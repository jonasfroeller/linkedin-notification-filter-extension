import { FILTERS } from './filters.js';

async function ensureContentScriptLoaded(tabId) {
  try {
    /* const response =  */await chrome.tabs.sendMessage(tabId, { action: 'ping' });
    // console.log('Content script already loaded', response);
    return true;
  } catch (error) {
    // console.log('Content script not loaded, injecting...');
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['content.js']
      });

      // console.log('Content script injected successfully');
      await new Promise(resolve => setTimeout(resolve, 100));
      return true;
    } catch (injectError) {
      // console.error('Failed to inject content script:', injectError);
      return false;
    }
  }
}

function loadFilters() {
  chrome.storage.sync.get('filters', (data) => {
    const filters = data.filters || {};
    
    Object.keys(FILTERS).forEach(filterId => {
      const checkbox = document.getElementById(`filter-${filterId}`);
      if (checkbox) {
        checkbox.checked = filters[filterId] || false;
      }
    });
    
    updateStats();
  });
}

function saveFilters() {
  const filters = {};
  
  Object.keys(FILTERS).forEach(filterId => {
    const checkbox = document.getElementById(`filter-${filterId}`);
    if (checkbox) {
      filters[filterId] = checkbox.checked;
    }
  });
  
  chrome.storage.sync.set({ filters }, () => {
    updateStats();
    showApplyingFeedback();
    notifyContentScript(filters);
  });
}

function showApplyingFeedback() {
  const statsElement = document.getElementById('stats');
  if (statsElement) {
    const originalText = statsElement.textContent;
    statsElement.textContent = '✓ Applied';
    statsElement.style.color = '#057642';
    
    setTimeout(() => {
      statsElement.textContent = originalText;
      statsElement.style.color = '';
    }, 800);
  }
}

async function notifyContentScript(filters) {
  chrome.tabs.query({ url: '*://*.linkedin.com/*' }, async (tabs) => {
    if (!tabs || tabs.length === 0) {
      // console.log('No LinkedIn tabs found');
      return;
    }
    
    for (const tab of tabs) {
      const loaded = await ensureContentScriptLoaded(tab.id);
      
      if (loaded) {
        chrome.tabs.sendMessage(
          tab.id, 
          { 
            action: 'updateFilters',
            filters: filters
          },
          (_response) => {
            if (chrome.runtime.lastError) {
              // console.log('Failed to send message to tab', tab.id);
            } else {
              // console.log('Filter update sent successfully to tab', tab.id);
            }
          }
        );
      }
    }
  });
}

function updateStats() {
  let activeCount = 0;
  
  Object.keys(FILTERS).forEach(filterId => {
    const checkbox = document.getElementById(`filter-${filterId}`);
    if (checkbox && checkbox.checked) {
      activeCount++;
    }
  });
  
  const statsElement = document.getElementById('stats');
  if (statsElement) {
    statsElement.textContent = `${activeCount} filter${activeCount !== 1 ? 's' : ''} active`;
  }
}

function resetFilters() {
  Object.keys(FILTERS).forEach(filterId => {
    const checkbox = document.getElementById(`filter-${filterId}`);
    if (checkbox) {
      checkbox.checked = false;
    }
  });
  
  saveFilters();
}

document.addEventListener('DOMContentLoaded', () => {
  loadFilters();
  
  Object.keys(FILTERS).forEach(filterId => {
    const checkbox = document.getElementById(`filter-${filterId}`);
    if (checkbox) {
      checkbox.addEventListener('change', saveFilters);
    }
  });
  
  const resetBtn = document.getElementById('reset-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', resetFilters);
  }
});
