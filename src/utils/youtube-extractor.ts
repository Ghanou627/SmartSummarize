/**
 * YouTube Caption Extractor
 * Extracts captions/subtitles from YouTube videos
 */

export interface YouTubeCaption {
  text: string;
  videoId: string | null;
  videoTitle: string;
  method: 'dom' | 'api' | 'fallback';
}

/**
 * Extract YouTube video ID from URL
 */
export function getYouTubeVideoId(): string | null {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('v');
}

/**
 * Get YouTube video title
 */
export function getYouTubeVideoTitle(): string {
  // Try multiple selectors for video title
  const selectors = [
    'h1.ytd-watch-metadata yt-formatted-string',
    'h1.ytd-video-primary-info-renderer',
    'h1.title',
    'ytd-watch-metadata h1',
    '#title h1'
  ];
  
  for (const selector of selectors) {
    const element = document.querySelector(selector);
    if (element?.textContent?.trim()) {
      return element.textContent.trim();
    }
  }
  
  return 'Vidéo YouTube';
}

/**
 * Extract captions from YouTube video
 */
export async function extractYouTubeCaptions(): Promise<YouTubeCaption> {
  const videoId = getYouTubeVideoId();
  const videoTitle = getYouTubeVideoTitle();
  
  // Method 1: Try to extract from DOM (caption segments)
  try {
    const captionText = await extractCaptionsFromDOM();
    if (captionText && captionText.length > 50) {
      return {
        text: captionText,
        videoId,
        videoTitle,
        method: 'dom'
      };
    }
  } catch (error) {
    console.log('DOM caption extraction failed:', error);
  }
  
  // Method 2: Try to extract from video description
  try {
    const description = extractVideoDescription();
    if (description && description.length > 100) {
      return {
        text: `Titre: ${videoTitle}\n\nDescription: ${description}`,
        videoId,
        videoTitle,
        method: 'fallback'
      };
    }
  } catch (error) {
    console.log('Description extraction failed:', error);
  }
  
  // Method 3: Fallback - just return title
  throw new Error(
    'Impossible d\'extraire les sous-titres. ' +
    'Veuillez activer les sous-titres sur la vidéo ou essayer une autre vidéo.'
  );
}

/**
 * Extract captions from DOM elements
 */
async function extractCaptionsFromDOM(): Promise<string | null> {
  // Wait a bit for captions to load
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Try to find caption segments
  const captionSelectors = [
    '.ytp-caption-segment',
    '.caption-window',
    '.ytp-caption-window-container'
  ];
  
  for (const selector of captionSelectors) {
    const segments = document.querySelectorAll(selector);
    if (segments.length > 0) {
      const text = Array.from(segments)
        .map(seg => seg.textContent?.trim())
        .filter(Boolean)
        .join(' ');
      
      if (text.length > 50) {
        return text;
      }
    }
  }
  
  // Try to get transcript from description or comments
  const transcriptButton = document.querySelector('[aria-label*="transcript" i], [aria-label*="Show transcript" i]');
  if (transcriptButton) {
    // Click to open transcript
    (transcriptButton as HTMLElement).click();
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const transcriptSegments = document.querySelectorAll('ytd-transcript-segment-renderer');
    if (transcriptSegments.length > 0) {
      const text = Array.from(transcriptSegments)
        .map(seg => seg.textContent?.trim())
        .filter(Boolean)
        .join(' ');
      
      return text;
    }
  }
  
  return null;
}

/**
 * Extract video description
 */
function extractVideoDescription(): string | null {
  const descriptionSelectors = [
    'ytd-text-inline-expander#description-inline-expander',
    '#description',
    'ytd-video-secondary-info-renderer #description',
    '.ytd-video-secondary-info-renderer #description'
  ];
  
  for (const selector of descriptionSelectors) {
    const element = document.querySelector(selector);
    if (element?.textContent?.trim()) {
      return element.textContent.trim();
    }
  }
  
  return null;
}

/**
 * Check if we're on a YouTube video page
 */
export function isYouTubeVideoPage(): boolean {
  return window.location.hostname.includes('youtube.com') && 
         window.location.pathname.includes('/watch');
}

