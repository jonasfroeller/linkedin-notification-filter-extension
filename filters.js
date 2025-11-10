export const FILTERS = {
  // --- High-priority, specific filters ---
  'birthdays': {
    selector: 'article:has(a[href*="BIRTHDAY"])',
    name: 'Birthdays'
  },
  'new-followers': {
    selector: 'article:has(a[href*="/comm/profile/view"]), article:has(a[href*="/in/"]:not([href*="?"]):not([href*="isRecommended"]))',
    name: 'New Followers'
  },
  'job-recommendations': {
    selector: 'article:has(a[href*="/jobs/collections/recommended"])',
    name: 'Job Recommendations'
  },
  'profile-analytics': {
    selector: 'article:has(a[href*="/analytics/profile-views"]), article:has(a[href*="/me/search-appearances"]), article:has(a[href*="/analytics/creator/content"])',
    name: 'Profile Analytics'
  },
  'company-analytics': {
    selector: 'article:has(a[href*="/admin/analytics/search-appearances"]), article:has(a[href*="/admin/analytics/visitors"])',
    name: 'Company Analytics'
  },
  'connection-suggestions': {
    selector: 'article:has(a[href*="?isRecommended=true"])',
    name: 'Connection Suggestions'
  },
  'page-suggestions': {
    selector: 'article:has(a[href*="/suggested-for-you/follow-page/"])',
    name: 'Page Suggestions'
  },
  'linkedin-news': {
    selector: 'article:has(a[href*="/news/daily-rundown/"])',
    name: 'LinkedIn News'
  },
  'news-articles': {
    selector: 'article:has(a[href*="/feed/news/"]), article:has(a[href*="/company/64871521"])',
    name: 'News Articles'
  },
  'live-videos': {
    selector: 'article:has(a[href*="/video/live/"])',
    name: 'Live Videos'
  },
  'live-events': {
    selector: 'article:has(a[href*="/video/event/"])',
    name: 'Live Events'
  },
  'newsletters': {
    selector: 'article:has(a[href*="/pulse/"])',
    name: 'Newsletters'
  },
  'games': {
    selector: 'article:has(a[href*="/games/"])',
    name: 'Games'
  },
  'job-suggestions-connection': {
    selector: 'article:has(a[href*="/company/"][href$="/jobs"])',
    name: 'Job Suggestions (Connection)'
  },

  // --- Medium-priority filters ---
  'network-posts': {
    selector: 'article:has(a[href*="highlightedUpdateType=SHARED_BY_YOUR_NETWORK"])',
    name: 'Network Posts'
  },
  'network-comments': {
    selector: 'article:has(a[href*="highlightedUpdateType=COMMENTS_BY_YOUR_NETWORK"])',
    name: 'Network Comments'
  },
  'suggested-posts': {
    selector: 'article:has(a[href*="highlightedUpdateType=CONTENT_YOU_MAYBE_INTERESTED_IN"])',
    name: 'Suggested Posts'
  },
  'suggested-posts-activity': {
    selector: 'article:has(a[href*="/recent-activity/shares"])',
    name: 'Suggested Posts (Activity)'
  },
  'company-posts': {
    selector: 'article:has(a[href*="highlightedUpdateType=SHARED_BY_YOUR_PAGE"])',
    name: 'Company Posts'
  },
  'company-trending': {
    selector: 'article:has(a[href*="highlightedUpdateType=PAGES_TRENDING_CONTENT_BY_COMPANY_YOU_FOLLOW"])',
    name: 'Company Trending'
  },
  'trending-network': {
    selector: 'article:has(a[href*="highlightedUpdateType=TOPIC_TRENDING_CONVERSATION_IN_YOUR_NETWORK"])',
    name: 'Trending Network'
  },
  'search-based-suggestions': {
    selector: 'article:has(a[href*="/in/"]:not([href*="?"]):not([href*="isRecommended"]):not([href*="/comm/"]))',
    name: 'Search-Based Suggestions'
  },
  
  // --- Lowest-priority, "catch-all" filter ---
  'news-feed-updates': {
    selector: 'article:has(a[href^="/feed/update/urn:li:activity:"])',
    name: 'News Feed Updates (basically everything else)'
  },
};
