/**
 * Content Script for SmartSummarize
 * Handles page content extraction, text selection, and YouTube caption extraction
 */

// Listen for messages from background and sidebar
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('Content script received message:', message);
  
  switch (message.type) {
    case 'EXTRACT_PAGE_CONTENT':
      const content = extractPageContent();
      sendResponse({ success: true, content });
      break;
      
    case 'EXTRACT_YOUTUBE_CAPTIONS':
      extractYouTubeCaptions().then(captions => {
        sendResponse({ success: true, captions });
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
 * Extract main content from the current page
 */
function extractPageContent(): string {
  // Try to find main content area
  const mainSelectors = [
    'main',
    'article',
    '[role="main"]',
    '.main-content',
    '#main-content',
    '.content',
    '#content'
  ];
  
  let contentElement: Element | null = null;
  
  for (const selector of mainSelectors) {
    contentElement = document.querySelector(selector);
    if (contentElement) break;
  }
  
  // Fallback to body if no main content found
  if (!contentElement) {
    contentElement = document.body;
  }
  
  // Extract text content
  let text = contentElement.innerText || contentElement.textContent || '';
  
  // Clean up the text
  text = text
    .replace(/\s+/g, ' ') // Normalize whitespace
    .replace(/\n{3,}/g, '\n\n') // Limit consecutive newlines
    .trim();
  
  return text;
}

/**
 * Extract YouTube video captions
 */
async function extractYouTubeCaptions(): Promise<string> {
  // Check if we're on a YouTube video page
  if (!window.location.hostname.includes('youtube.com') || 
      !window.location.pathname.includes('/watch')) {
    throw new Error('Not a YouTube video page');
  }
  
  // Try to extract captions from YouTube player
  // Method 1: Check for caption track elements
  const captionTracks = document.querySelectorAll('.ytp-caption-segment');
  if (captionTracks.length > 0) {
    const captions = Array.from(captionTracks)
      .map(track => track.textContent)
      .join(' ');
    return captions;
  }
  
  // Method 2: Try to get transcript from description or comments
  // This is a fallback - in production, you'd use YouTube API
  const description = document.querySelector('#description')?.textContent || '';
  
  if (description.length > 100) {
    return description;
  }
  
  // Method 3: Extract video title and description as fallback
  const title = document.querySelector('h1.ytd-video-primary-info-renderer')?.textContent || 
                document.querySelector('h1.title')?.textContent || '';
  
  if (title) {
    return `Titre de la vidéo: ${title}\n\n${description}`;
  }
  
  throw new Error('Impossible d\'extraire les sous-titres. Veuillez activer les sous-titres sur la vidéo.');
}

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

