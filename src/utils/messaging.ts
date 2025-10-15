/**
 * Chrome Extension Messaging Utilities
 * Type-safe message passing between components
 */

export type MessageType =
  | 'OPEN_SIDE_PANEL'
  | 'EXTRACT_PAGE_CONTENT'
  | 'EXTRACT_YOUTUBE_CAPTIONS'
  | 'SUMMARIZE_PAGE'
  | 'EXPLAIN_TEXT'
  | 'GET_SETTINGS'
  | 'UPDATE_SETTINGS';

export interface Message {
  type: MessageType;
  [key: string]: any;
}

export interface MessageResponse {
  success: boolean;
  [key: string]: any;
}

/**
 * Send a message to the background script
 */
export function sendMessage(message: Message): Promise<MessageResponse> {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, (response) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Send a message to a specific tab
 */
export function sendMessageToTab(tabId: number, message: Message): Promise<MessageResponse> {
  return new Promise((resolve, reject) => {
    chrome.tabs.sendMessage(tabId, message, (response) => {
      if (chrome.runtime.lastError) {
        reject(chrome.runtime.lastError);
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Get the current active tab
 */
export async function getCurrentTab(): Promise<chrome.tabs.Tab> {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab) {
    throw new Error('No active tab found');
  }
  return tab;
}

/**
 * Open the side panel for a specific tab
 */
export async function openSidePanel(tabId?: number): Promise<void> {
  if (tabId) {
    await chrome.sidePanel.open({ tabId });
  } else {
    const tab = await getCurrentTab();
    if (tab.id) {
      await chrome.sidePanel.open({ tabId: tab.id });
    }
  }
}

