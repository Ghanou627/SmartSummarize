/**
 * Content Script for SmartSummarize
 * Handles page content extraction, text selection, and YouTube caption extraction
 */

import { extractPageContent } from '../utils/content-extractor';
import { extractYouTubeCaptions, isYouTubeVideoPage } from '../utils/youtube-extractor';

// Listen for messages from background and sidebar
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Content script received message:', message);
  
  switch (message.type) {
    case 'EXTRACT_PAGE_CONTENT':
      try {
        const extracted = extractPageContent();
        sendResponse({ 
          success: true, 
          content: extracted.text,
          title: extracted.title,
          wordCount: extracted.wordCount
        });
      } catch (error: any) {
        sendResponse({ success: false, error: error.message });
      }
      break;
      
    case 'EXTRACT_YOUTUBE_CAPTIONS':
      if (!isYouTubeVideoPage()) {
        sendResponse({ 
          success: false, 
          error: 'Cette fonctionnalité ne fonctionne que sur les pages vidéo YouTube' 
        });
        break;
      }
      
      extractYouTubeCaptions().then(result => {
        sendResponse({ 
          success: true, 
          captions: result.text,
          videoTitle: result.videoTitle,
          videoId: result.videoId
        });
      }).catch(error => {
        sendResponse({ success: false, error: error.message });
      });
      return true; // Keep channel open for async response
      
    default:
      console.log('Unknown message type:', message.type);
  }
  
  return false;
});





/**
 * Handle text selection and show floating button
 */
let floatingButton: HTMLElement | null = null;

document.addEventListener('mouseup', (event) => {
  const selection = window.getSelection();
  const selectedText = selection?.toString().trim();
  
  if (selectedText && selectedText.length > 10) {
    showFloatingButton(event.pageX, event.pageY, selectedText);
  } else {
    hideFloatingButton();
  }
});

function showFloatingButton(x: number, y: number, text: string) {
  // Remove existing button if any
  hideFloatingButton();
  
  // Create floating button
  floatingButton = document.createElement('div');
  floatingButton.id = 'smartsummarize-floating-button';
  floatingButton.style.cssText = `
    position: absolute;
    left: ${x}px;
    top: ${y - 40}px;
    z-index: 10000;
    background: #4F46E5;
    color: white;
    padding: 8px 16px;
    border-radius: 8px;
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    display: flex;
    gap: 8px;
  `;
  
  // Create buttons
  const summarizeBtn = document.createElement('button');
  summarizeBtn.textContent = '📝 Résumer';
  summarizeBtn.style.cssText = `
    background: transparent;
    border: none;
    color: white;
    cursor: pointer;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 14px;
  `;
  summarizeBtn.addEventListener('mouseenter', () => {
    summarizeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
  });
  summarizeBtn.addEventListener('mouseleave', () => {
    summarizeBtn.style.background = 'transparent';
  });
  summarizeBtn.addEventListener('click', () => {
    handleSummarizeSelection(text);
    hideFloatingButton();
  });
  
  const explainBtn = document.createElement('button');
  explainBtn.textContent = '🎓 Expliquer';
  explainBtn.style.cssText = summarizeBtn.style.cssText;
  explainBtn.addEventListener('mouseenter', () => {
    explainBtn.style.background = 'rgba(255, 255, 255, 0.2)';
  });
  explainBtn.addEventListener('mouseleave', () => {
    explainBtn.style.background = 'transparent';
  });
  explainBtn.addEventListener('click', () => {
    handleExplainSelection(text);
    hideFloatingButton();
  });
  
  floatingButton.appendChild(summarizeBtn);
  floatingButton.appendChild(explainBtn);
  document.body.appendChild(floatingButton);
}

function hideFloatingButton() {
  if (floatingButton) {
    floatingButton.remove();
    floatingButton = null;
  }
}

function handleSummarizeSelection(text: string) {
  // Send message to background to open side panel with selected text
  chrome.runtime.sendMessage({
    type: 'OPEN_SIDE_PANEL',
    action: 'summarize',
    text
  });
}

function handleExplainSelection(text: string) {
  // Send message to background to open side panel with selected text
  chrome.runtime.sendMessage({
    type: 'OPEN_SIDE_PANEL',
    action: 'explain',
    text
  });
}

console.log('SmartSummarize content script loaded');

