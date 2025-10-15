import React, { useState, useEffect } from 'react';
import { aiAdapter, SummaryResult, ExplanationResult } from '../adapter/adapter';

type ViewMode = 'home' | 'summary' | 'explanation' | 'settings';

interface Settings {
  aiMode: 'mock' | 'on-device' | 'cloud';
  language: string;
  tone: string;
  consentGiven: boolean;
}

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [loading, setLoading] = useState(false);
  const [summaryResult, setSummaryResult] = useState<SummaryResult | null>(null);
  const [explanationResult, setExplanationResult] = useState<ExplanationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState<Settings>({
    aiMode: 'mock',
    language: 'fr',
    tone: 'regular',
    consentGiven: false
  });
  const [showConsentModal, setShowConsentModal] = useState(false);

  // Load settings on mount
  useEffect(() => {
    chrome.storage.sync.get(['aiMode', 'language', 'tone', 'consentGiven'], (result) => {
      setSettings({
        aiMode: result.aiMode || 'mock',
        language: result.language || 'fr',
        tone: result.tone || 'regular',
        consentGiven: result.consentGiven || false
      });
      aiAdapter.setMode(result.aiMode || 'mock');
    });
  }, []);

  const handleSummarizePage = async () => {
    setLoading(true);
    setError(null);
    setSummaryResult(null);
    
    try {
      // Check if cloud mode requires consent
      if (settings.aiMode === 'cloud' && !settings.consentGiven) {
        setShowConsentModal(true);
        setLoading(false);
        return;
      }

      // Get current tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab.id) {
        throw new Error('Impossible de récupérer l\'onglet actif');
      }

      // Request page content from content script
      const response = await chrome.tabs.sendMessage(tab.id, { type: 'EXTRACT_PAGE_CONTENT' });
      
      if (!response.success || !response.content) {
        throw new Error('Impossible d\'extraire le contenu de la page');
      }

      // Summarize the content
      const result = await aiAdapter.summarizeText(response.content);
      setSummaryResult(result);
      setViewMode('summary');
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleSummarizeVideo = async () => {
    setLoading(true);
    setError(null);
    setSummaryResult(null);
    
    try {
      if (settings.aiMode === 'cloud' && !settings.consentGiven) {
        setShowConsentModal(true);
        setLoading(false);
        return;
      }

      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      
      if (!tab.id) {
        throw new Error('Impossible de récupérer l\'onglet actif');
      }

      // Check if we're on YouTube
      if (!tab.url?.includes('youtube.com/watch')) {
        throw new Error('Cette fonctionnalité ne fonctionne que sur les pages vidéo YouTube');
      }

      // Request captions from content script
      const response = await chrome.tabs.sendMessage(tab.id, { type: 'EXTRACT_YOUTUBE_CAPTIONS' });
      
      if (!response.success || !response.captions) {
        throw new Error(response.error || 'Impossible d\'extraire les sous-titres');
      }

      // Summarize the transcript
      const result = await aiAdapter.summarizeTranscript(response.captions);
      setSummaryResult(result);
      setViewMode('summary');
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleExplainSelection = async (text: string) => {
    setLoading(true);
    setError(null);
    setExplanationResult(null);
    
    try {
      if (settings.aiMode === 'cloud' && !settings.consentGiven) {
        setShowConsentModal(true);
        setLoading(false);
        return;
      }

      const result = await aiAdapter.explainText(text, { level: '12' });
      setExplanationResult(result);
      setViewMode('explanation');
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingsChange = (key: keyof Settings, value: any) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    chrome.storage.sync.set({ [key]: value });
    
    if (key === 'aiMode') {
      aiAdapter.setMode(value);
      
      // Show consent modal if switching to cloud mode
      if (value === 'cloud' && !settings.consentGiven) {
        setShowConsentModal(true);
      }
    }
  };

  const handleConsentAccept = () => {
    handleSettingsChange('consentGiven', true);
    setShowConsentModal(false);
  };

  const handleConsentDecline = () => {
    handleSettingsChange('aiMode', 'mock');
    setShowConsentModal(false);
  };

  // Listen for messages from content script
  useEffect(() => {
    const messageListener = (message: any) => {
      if (message.type === 'OPEN_SIDE_PANEL') {
        if (message.action === 'explain' && message.text) {
          handleExplainSelection(message.text);
        } else if (message.action === 'summarize' && message.text) {
          // Handle summarize selection
          aiAdapter.summarizeText(message.text).then(result => {
            setSummaryResult(result);
            setViewMode('summary');
          });
        }
      }
    };

    chrome.runtime.onMessage.addListener(messageListener);
    
    return () => {
      chrome.runtime.onMessage.removeListener(messageListener);
    };
  }, [settings]);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">
            <span className="logo-icon">✨</span>
            SmartSummarize
          </h1>
          <button 
            className="settings-button"
            onClick={() => setViewMode(viewMode === 'settings' ? 'home' : 'settings')}
            aria-label="Paramètres"
          >
            ⚙️
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {viewMode === 'home' && (
          <div className="home-view">
            <div className="welcome-section">
              <h2>Bienvenue !</h2>
              <p>Résumez et expliquez n'importe quelle page ou vidéo YouTube rapidement.</p>
            </div>

            <div className="actions">
              <button 
                className="action-button primary"
                onClick={handleSummarizePage}
                disabled={loading}
              >
                <span className="button-icon">📄</span>
                <span className="button-text">Résumer la page</span>
              </button>

              <button 
                className="action-button secondary"
                onClick={handleSummarizeVideo}
                disabled={loading}
              >
                <span className="button-icon">🎥</span>
                <span className="button-text">Résumer la vidéo</span>
              </button>

              <div className="info-box">
                <p className="info-text">
                  💡 <strong>Astuce :</strong> Sélectionnez du texte sur la page pour le résumer ou l'expliquer.
                </p>
              </div>
            </div>

            {error && (
              <div className="error-box">
                <span className="error-icon">⚠️</span>
                <span className="error-text">{error}</span>
              </div>
            )}
          </div>
        )}

        {viewMode === 'summary' && summaryResult && (
          <div className="result-view">
            <div className="result-header">
              <button 
                className="back-button"
                onClick={() => setViewMode('home')}
              >
                ← Retour
              </button>
              <h2>Résumé</h2>
            </div>

            <div className="result-content">
              <div className="summary-short">
                <h3>Résumé court</h3>
                <p>{summaryResult.short}</p>
              </div>

              <div className="summary-bullets">
                <h3>Points clés</h3>
                <ul>
                  {summaryResult.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              </div>

              {summaryResult.detailed && (
                <div className="summary-detailed">
                  <h3>Détails</h3>
                  <p>{summaryResult.detailed}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {viewMode === 'explanation' && explanationResult && (
          <div className="result-view">
            <div className="result-header">
              <button 
                className="back-button"
                onClick={() => setViewMode('home')}
              >
                ← Retour
              </button>
              <h2>Explication</h2>
            </div>

            <div className="result-content">
              <div className="explanation">
                <p>{explanationResult.explanation}</p>
              </div>
            </div>
          </div>
        )}

        {viewMode === 'settings' && (
          <div className="settings-view">
            <div className="result-header">
              <button 
                className="back-button"
                onClick={() => setViewMode('home')}
              >
                ← Retour
              </button>
              <h2>Paramètres</h2>
            </div>

            <div className="settings-content">
              <div className="setting-group">
                <label htmlFor="ai-mode">Mode IA</label>
                <select 
                  id="ai-mode"
                  value={settings.aiMode}
                  onChange={(e) => handleSettingsChange('aiMode', e.target.value)}
                >
                  <option value="mock">Mock (hors ligne)</option>
                  <option value="on-device">Sur l'appareil</option>
                  <option value="cloud">Cloud (nécessite une clé API)</option>
                </select>
                <p className="setting-description">
                  {settings.aiMode === 'mock' && 'Utilise un résumeur basique sans connexion internet'}
                  {settings.aiMode === 'on-device' && 'Traitement local sur votre appareil'}
                  {settings.aiMode === 'cloud' && 'Utilise des API cloud pour de meilleurs résultats'}
                </p>
              </div>

              <div className="setting-group">
                <label htmlFor="language">Langue</label>
                <select 
                  id="language"
                  value={settings.language}
                  onChange={(e) => handleSettingsChange('language', e.target.value)}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                </select>
              </div>

              <div className="setting-group">
                <label htmlFor="tone">Ton</label>
                <select 
                  id="tone"
                  value={settings.tone}
                  onChange={(e) => handleSettingsChange('tone', e.target.value)}
                >
                  <option value="regular">Normal</option>
                  <option value="formal">Formel</option>
                  <option value="casual">Décontracté</option>
                </select>
              </div>

              <div className="privacy-info">
                <h3>🔒 Confidentialité</h3>
                <p>
                  En mode "Mock" et "Sur l'appareil", vos données restent privées et ne quittent jamais votre navigateur.
                  En mode "Cloud", les textes sont envoyés à des services externes pour traitement.
                </p>
              </div>
            </div>
          </div>
        )}

        {loading && (
          <div className="loading-overlay">
            <div className="spinner"></div>
            <p>Traitement en cours...</p>
          </div>
        )}
      </main>

      {/* Consent Modal */}
      {showConsentModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Consentement requis</h2>
            <p>
              Le mode Cloud envoie le contenu des pages à des services externes (OpenAI ou Gemini) pour traitement.
              Vos données seront traitées selon les politiques de confidentialité de ces services.
            </p>
            <p>
              <strong>Acceptez-vous d'utiliser le mode Cloud ?</strong>
            </p>
            <div className="modal-actions">
              <button className="button-secondary" onClick={handleConsentDecline}>
                Refuser
              </button>
              <button className="button-primary" onClick={handleConsentAccept}>
                Accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

