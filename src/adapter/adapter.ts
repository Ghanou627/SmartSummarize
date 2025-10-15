/**
 * AI Adapter for SmartSummarize
 * Supports multiple modes: mock, on-device, cloud
 */

export interface SummaryResult {
  short: string;
  bullets: string[];
  detailed?: string;
}

export interface ExplanationResult {
  explanation: string;
}

export type AIMode = 'mock' | 'on-device' | 'cloud';

/**
 * Mock AI Summarizer - Simple heuristics-based implementation
 */
class MockSummarizer {
  summarizeText(text: string): SummaryResult {
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [];
    const words = text.split(/\s+/);
    
    // Extract first 2-3 sentences for short summary
    const shortSummary = sentences.slice(0, 2).join(' ').trim() || 
      'Ce texte contient des informations importantes.';
    
    // Generate key bullets from headings or important sentences
    const bullets = this.extractKeyPoints(text, sentences);
    
    // Detailed summary (first paragraph or first 5 sentences)
    const detailed = sentences.slice(0, 5).join(' ').trim();
    
    return {
      short: shortSummary,
      bullets,
      detailed
    };
  }

  private extractKeyPoints(text: string, sentences: string[]): string[] {
    const bullets: string[] = [];
    
    // Try to extract headings (lines that are short and capitalized)
    const lines = text.split('\n');
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed.length > 10 && trimmed.length < 100 && 
          /^[A-Z]/.test(trimmed) && !trimmed.endsWith('.')) {
        bullets.push(trimmed);
        if (bullets.length >= 5) break;
      }
    }
    
    // If no headings found, use first sentence of each paragraph
    if (bullets.length < 3) {
      bullets.length = 0;
      const paragraphs = text.split(/\n\n+/);
      for (const para of paragraphs.slice(0, 5)) {
        const firstSentence = para.match(/[^.!?]+[.!?]+/)?.[0]?.trim();
        if (firstSentence && firstSentence.length > 20) {
          bullets.push(firstSentence);
        }
      }
    }
    
    // Fallback: use evenly distributed sentences
    if (bullets.length < 3 && sentences.length >= 3) {
      bullets.length = 0;
      const step = Math.floor(sentences.length / 4);
      for (let i = 0; i < sentences.length && bullets.length < 5; i += step) {
        bullets.push(sentences[i].trim());
      }
    }
    
    return bullets.slice(0, 6);
  }

  explainText(text: string, level: string = '12'): ExplanationResult {
    const words = text.split(/\s+/).length;
    
    let explanation = `En termes simples : ${text.substring(0, 200)}`;
    
    if (level === '12') {
      explanation = `Explication simple : Ce texte parle de concepts importants. ` +
        `Il contient environ ${words} mots. ` +
        `L'idée principale est présentée au début, et les détails suivent. ` +
        `C'est comme expliquer quelque chose à un ami de manière claire et directe.`;
    }
    
    return { explanation };
  }

  summarizeTranscript(transcript: string): SummaryResult {
    // Similar to summarizeText but optimized for spoken content
    return this.summarizeText(transcript);
  }
}

/**
 * Cloud AI Adapter - Calls external APIs (OpenAI, Gemini)
 */
class CloudAdapter {
  private apiKey: string;
  private provider: 'openai' | 'gemini';

  constructor(apiKey: string, provider: 'openai' | 'gemini' = 'openai') {
    this.apiKey = apiKey;
    this.provider = provider;
  }

  async summarizeText(text: string): Promise<SummaryResult> {
    // Placeholder for cloud API call
    // In production, this would call OpenAI or Gemini API
    const prompt = `Résume le texte suivant en 2-3 phrases courtes et fournis 3-6 points clés:\n\n${text}`;
    
    // TODO: Implement actual API call
    // const response = await this.callAPI(prompt);
    
    // For now, return mock data
    return new MockSummarizer().summarizeText(text);
  }

  async explainText(text: string, level: string = '12'): Promise<ExplanationResult> {
    const prompt = `Explique ce texte comme si tu parlais à un enfant de ${level} ans:\n\n${text}`;
    
    // TODO: Implement actual API call
    return new MockSummarizer().explainText(text, level);
  }

  async summarizeTranscript(transcript: string): Promise<SummaryResult> {
    return this.summarizeText(transcript);
  }

  private async callAPI(prompt: string): Promise<string> {
    // Placeholder for actual API implementation
    throw new Error('Cloud API not implemented - use mock mode');
  }
}

/**
 * Main Adapter Interface
 */
export class AIAdapter {
  private mode: AIMode;
  private mockSummarizer: MockSummarizer;
  private cloudAdapter?: CloudAdapter;

  constructor(mode: AIMode = 'mock') {
    this.mode = mode;
    this.mockSummarizer = new MockSummarizer();
    
    // Initialize cloud adapter if needed
    if (mode === 'cloud') {
      // In production, get API key from environment or storage
      const apiKey = ''; // TODO: Get from chrome.storage or env
      const provider = 'openai'; // TODO: Get from config
      this.cloudAdapter = new CloudAdapter(apiKey, provider);
    }
  }

  async summarizeText(text: string, options: { mode?: AIMode } = {}): Promise<SummaryResult> {
    const mode = options.mode || this.mode;
    
    if (mode === 'cloud' && this.cloudAdapter) {
      return this.cloudAdapter.summarizeText(text);
    }
    
    // Default to mock
    return this.mockSummarizer.summarizeText(text);
  }

  async explainText(text: string, options: { level?: string } = {}): Promise<ExplanationResult> {
    const level = options.level || '12';
    
    if (this.mode === 'cloud' && this.cloudAdapter) {
      return this.cloudAdapter.explainText(text, level);
    }
    
    // Default to mock
    return this.mockSummarizer.explainText(text, level);
  }

  async summarizeTranscript(transcript: string, options: { mode?: AIMode } = {}): Promise<SummaryResult> {
    const mode = options.mode || this.mode;
    
    if (mode === 'cloud' && this.cloudAdapter) {
      return this.cloudAdapter.summarizeTranscript(transcript);
    }
    
    // Default to mock
    return this.mockSummarizer.summarizeTranscript(transcript);
  }

  setMode(mode: AIMode) {
    this.mode = mode;
  }

  getMode(): AIMode {
    return this.mode;
  }
}

// Export singleton instance
export const aiAdapter = new AIAdapter('mock');

