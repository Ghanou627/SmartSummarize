/**
 * Background Service Worker for SmartSummarize
 * Handles extension lifecycle, messaging, and side panel management
 */

// Listen for extension icon click
chrome.action.onClicked.addListener((tab) => {
  if (tab.id) {
    // Open side panel
    chrome.sidePanel.open({ tabId: tab.id });
  }
});

// Handle messages from content scripts and sidebar
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Background received message:', message);
  
  switch (message.type) {
    case 'OPEN_SIDE_PANEL':
      if (sender.tab?.id) {
        chrome.sidePanel.open({ tabId: sender.tab.id });
      }
      sendResponse({ success: true });
      break;
      
    case 'GET_PAGE_CONTENT':
      // Request page content from content script
      if (message.tabId) {
        chrome.tabs.sendMessage(message.tabId, { type: 'EXTRACT_PAGE_CONTENT' }, (response) => {
          sendResponse(response);
        });
        return true; // Keep channel open for async response
      }
      break;
      
    case 'SUMMARIZE_PAGE':
      // Forward to content script to extract content
      if (sender.tab?.id) {
        chrome.tabs.sendMessage(sender.tab.id, { type: 'EXTRACT_PAGE_CONTENT' }, (response) => {
          sendResponse(response);
        });
        return true;
      }
      break;
      
    case 'GET_YOUTUBE_CAPTIONS':
      // Request YouTube captions from content script
      if (message.tabId) {
        chrome.tabs.sendMessage(message.tabId, { type: 'EXTRACT_YOUTUBE_CAPTIONS' }, (response) => {
          sendResponse(response);
        });
        return true;
      }
      break;
      
    default:
      console.log('Unknown message type:', message.type);
  }
  
  return false;
});

// Handle installation
chrome.runtime.onInstalled.addListener((details) => {
  console.log('SmartSummarize installed:', details.reason);
  
  // Set default settings
  chrome.storage.sync.set({
    aiMode: 'mock',
    language: 'fr',
    tone: 'regular',
    consentGiven: false
  });
});

console.log('SmartSummarize background service worker loaded');

