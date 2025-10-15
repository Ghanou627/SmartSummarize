/**
 * Content Extractor Utilities
 * Advanced content extraction from web pages
 */

export interface ExtractedContent {
  title: string;
  text: string;
  url: string;
  wordCount: number;
}

/**
 * Extract clean text content from a web page
 */
export function extractPageContent(): ExtractedContent {
  // Get page title
  const title = document.title || 'Sans titre';
  
  // Get page URL
  const url = window.location.href;
  
  // Try to find main content area with priority selectors
  const mainSelectors = [
    'article',
    'main',
    '[role="main"]',
    '.post-content',
    '.article-content',
    '.entry-content',
    '.main-content',
    '#main-content',
    '.content',
    '#content',
    '.post',
    '.article'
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
  
  // Clone the element to avoid modifying the actual page
  const clonedElement = contentElement.cloneNode(true) as Element;
  
  // Remove unwanted elements
  const unwantedSelectors = [
    'script',
    'style',
    'nav',
    'header',
    'footer',
    '.advertisement',
    '.ads',
    '.sidebar',
    '.comments',
    '.social-share',
    '[role="navigation"]',
    '[role="complementary"]'
  ];
  
  unwantedSelectors.forEach(selector => {
    clonedElement.querySelectorAll(selector).forEach(el => el.remove());
  });
  
  // Extract text content
  let text = clonedElement.textContent || '';
  
  // Clean up the text
  text = text
    .replace(/\s+/g, ' ') // Normalize whitespace
    .replace(/\n{3,}/g, '\n\n') // Limit consecutive newlines
    .trim();
  
  // Count words
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
  
  return {
    title,
    text,
    url,
    wordCount
  };
}

/**
 * Extract selected text from the page
 */
export function getSelectedText(): string | null {
  const selection = window.getSelection();
  return selection?.toString().trim() || null;
}

/**
 * Check if current page is a YouTube video page
 */
export function isYouTubePage(): boolean {
  return window.location.hostname.includes('youtube.com') && 
         window.location.pathname.includes('/watch');
}

/**
 * Extract YouTube video ID from URL
 */
export function getYouTubeVideoId(): string | null {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('v');
}

/**
 * Extract YouTube video title
 */
export function getYouTubeVideoTitle(): string {
  const titleElement = document.querySelector('h1.ytd-video-primary-info-renderer') ||
                       document.querySelector('h1.title') ||
                       document.querySelector('h1');
  
  return titleElement?.textContent?.trim() || 'Vidéo YouTube';
}

