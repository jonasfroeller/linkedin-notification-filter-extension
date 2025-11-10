let FILTERS = {};
let FILTERS_LOADED = false;

async function loadSharedFilters(retries = 2) {
  try {
    const moduleUrl = chrome.runtime.getURL('filters.js');
    const mod = await import(moduleUrl);
    FILTERS = mod.FILTERS || {};
    FILTERS_LOADED = Object.keys(FILTERS).length > 0;
  } catch (e) {
    FILTERS = {};
    FILTERS_LOADED = false;
    if (retries > 0) {
      setTimeout(() => loadSharedFilters(retries - 1), 500);
    }
  }
}

/* const FILTER_PRIORITY = [
  'birthdays', 'new-followers', 'job-recommendations', 'job-suggestions-connection', 
  'profile-analytics', 'company-analytics', 'connection-suggestions', 'page-suggestions',
  'linkedin-news', 'news-articles', 'games', 'live-videos', 'live-events',
  'newsletters', 'network-posts', 'network-comments', 'suggested-posts',
  'suggested-posts-activity', 'company-posts', 'company-trending',
  'trending-network', 'search-based-suggestions', 'news-feed-updates'
]; */

let activeFilters = {};
let observer = null;

// console.log('🔵 LinkedIn Filter: Content script loaded!');

function processFilters() {
  // console.log('🔄 LinkedIn Filter: Processing filters...', activeFilters);
  
  let hiddenCount = 0;
  let shownCount = 0;

  const allNotifications = document.querySelectorAll('article.nt-card, article[data-finite-scroll-hotkey], .scaffold-finite-scroll__content article, .nt-card-list article, article');

  if (!FILTERS_LOADED) {
    return; // Avoid work until filters available
  }

  // console.log(`📊 LinkedIn Filter: Found ${allNotifications.length} articles on page`);

  // Build a cache of matching articles per filter selector.
  // Using querySelectorAll once per filter avoids Element.matches issues with complex selectors (notably :has())
  // and is generally faster for large pages since it turns F*A into F + A*avgMatches.
  const filterMatchCache = {};
  const buildCacheFor = (filterId) => {
    if (filterMatchCache[filterId]) return filterMatchCache[filterId];
    const filter = FILTERS[filterId];
    if (!filter) {
      filterMatchCache[filterId] = new Set();
      return filterMatchCache[filterId];
    }
    try {
      // Returns NodeList of articles (because selector always begins with article:has(...))
      const matches = document.querySelectorAll(filter.selector);
      filterMatchCache[filterId] = new Set(matches);
    } catch (e) {
      // Selector invalid in this environment; treat as no matches.
      filterMatchCache[filterId] = new Set();
    }
    return filterMatchCache[filterId];
  };

  allNotifications.forEach(notification => {
    // Determine all filters that match this notification. Hide if ANY active filter matches.
    const matchedIds = [];
    for (const filterId of Object.keys(FILTERS)) {
      const matchSet = buildCacheFor(filterId);
      if (matchSet.has(notification)) matchedIds.push(filterId);
    }

    const activeMatchedIds = matchedIds.filter(id => !!activeFilters[id]);
    const shouldHide = activeMatchedIds.length > 0;

    if (shouldHide) {
      if (notification.style.display !== 'none') {
        notification.style.display = 'none';
        notification.setAttribute('data-linkedin-filter', activeMatchedIds.join(','));
        hiddenCount++;
      }
    } else {
      if (notification.style.display === 'none') {
        notification.style.display = '';
        notification.removeAttribute('data-linkedin-filter');
        shownCount++;
      }
    }
  });

  // console.log(`✅ LinkedIn Filter: Hidden ${hiddenCount}, Shown ${shownCount} notifications`);
}

function initializeObserver() {
  if (observer) {
    observer.disconnect();
    // console.log('🔄 LinkedIn Filter: Disconnecting old observer');
  }

  observer = new MutationObserver((mutations) => {
    let shouldReapply = false;

    mutations.forEach((mutation) => {
      if (mutation.addedNodes.length > 0) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if ((node.matches && node.matches('article')) || 
                (node.querySelector && node.querySelector('article'))) {
              shouldReapply = true;
            }
          }
        });
      }
    });

    if (shouldReapply) {
      // console.log('🆕 LinkedIn Filter: New content detected, reprocessing...');
      processFilters();
    }
  });

  const targetNode = document.body;
  if (targetNode) {
    observer.observe(targetNode, {
      childList: true,
      subtree: true
    });

    // console.log('👁️ LinkedIn Filter: Observer active on body');
  }
}

chrome.runtime.onMessage.addListener((message/* , sender */, sendResponse) => {
  // console.log('📨 LinkedIn Filter: Received message', message);
  
  if (message.action === 'ping') {
    sendResponse({loaded: true});
    return true;
  }
  
  if (message.action === 'updateFilters') {
    if (message.filters) {
      activeFilters = message.filters;
      // console.log('💾 LinkedIn Filter: Updated activeFilters', activeFilters);
    }
    
    processFilters();
    sendResponse({success: true});
  }
  return true;
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  // console.log('💾 LinkedIn Filter: Storage changed', changes);

  if (namespace === 'sync' && changes.filters) {
    activeFilters = changes.filters.newValue || {};
    // console.log('🔄 LinkedIn Filter: Filters updated from storage', activeFilters);
    processFilters();
  }
});

async function init() {
  // console.log('🚀 LinkedIn Filter: Initializing...');
  await loadSharedFilters();
  
  chrome.storage.sync.get('filters', (data) => {
    activeFilters = data.filters || {};
    // console.log('📥 LinkedIn Filter: Loaded initial filters', activeFilters);
    
    initializeObserver();
    processFilters();
    // Staggered reprocessing to catch late-loaded articles
    [500, 1500, 3500].forEach(delay => setTimeout(processFilters, delay));
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Handle LinkedIn SPA navigation
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    // console.log('🔀 LinkedIn Filter: Navigation to', url);
    
    setTimeout(() => {
      chrome.storage.sync.get('filters', (data) => {
        activeFilters = data.filters || {};
        initializeObserver();
        processFilters();
      });
    }, 500);
  }
}).observe(document, { subtree: true, childList: true });
