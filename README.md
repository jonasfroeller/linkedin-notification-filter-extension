# LinkedIn Notification Filter (Chrome Extension)

Hide LinkedIn notifications you don't want to see. Toggle categories in the popup; matching notifications are hidden in real time. Works across LinkedIn's SPA. Settings sync via Chrome.

## Why?

[LinkedIn Notification settings](https://www.linkedin.com/mypreferences/d/categories/notifications) are confusing. This extension makes it easier to filter without going to the settings page, reloading, and checking what was filtered. It filters in real time, making the process simpler.

## Preview

![linkedin.notification.filter.extension.preview](./linkedin.notification.filter.extension.preview.png)

## Install

1) Open `chrome://extensions` → enable Developer mode → Load unpacked → select this folder.

## Use

1) Open linkedin.com (e.g., [Notifications](https://www.linkedin.com/notifications)).
2) Click the extension icon → toggle categories. Changes apply instantly. Use "Reset All" to disable everything.

## What it filters

| Category                     | Description                        |
| ---------------------------- | ---------------------------------- |
| Birthdays                    | Birthday reminders                 |
| New Followers                | Someone followed you               |
| Job Recommendations          | Suggested job collections          |
| Profile Analytics            | Views, appearances, impressions    |
| Company Analytics            | Performance metrics                |
| Connection Suggestions       | People you may know                |
| Page Suggestions             | Companies/pages to follow          |
| LinkedIn News                | Daily rundown and news articles    |
| News Articles                | Suggested news articles            |
| Live Videos                  | Live broadcast notifications       |
| Live Events                  | Scheduled live events              |
| Newsletters                  | Creator content you follow         |
| Games                        | LinkedIn games notifications       |
| Job Suggestions (Connection) | Company job suggestions            |
| Network Posts                | Direct posts from your network     |
| Network Comments             | When connections comment on posts  |
| Suggested Posts              | Content you may be interested in   |
| Suggested Posts (Activity)   | Posts from people you don't follow |
| Company Posts                | Updates from company pages         |
| Company Trending             | Popular posts from employees       |
| Trending Network             | Popular topics among connections   |
| Search-Based Suggestions     | Based on your recent searches      |
| News Feed Updates            | Generic news updates from feed     |

## How it works

- Content script scans notification articles and hides matches using selectors.
- Updates run automatically on DOM changes and SPA navigation.
- Preferences are stored in `chrome.storage.sync` and applied across open LinkedIn tabs.

## Permissions

- storage, activeTab, scripting
- Hosts: https://www.linkedin.com/*

## Privacy

No data leaves your browser. No external requests.
