# Architecture de SmartSummarize

Ce document décrit l'architecture technique de l'extension Chrome SmartSummarize.

## Vue d'ensemble

SmartSummarize est une extension Chrome Manifest V3 construite avec React, TypeScript et Vite. L'architecture suit le modèle MV3 avec séparation claire entre les composants.

## Diagramme d'architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         User Interface                       │
│  ┌────────────────┐  ┌──────────────┐  ┌─────────────────┐ │
│  │  Action Icon   │  │  Side Panel  │  │ Floating Button │ │
│  │   (Toolbar)    │  │   (React)    │  │  (Selection)    │ │
│  └────────┬───────┘  └──────┬───────┘  └────────┬────────┘ │
└───────────┼──────────────────┼──────────────────┼──────────┘
            │                  │                  │
            ▼                  ▼                  ▼
┌───────────────────────────────────────────────────────────┐
│              Background Service Worker (MV3)               │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  • Message routing                                    │ │
│  │  • Side panel management                             │ │
│  │  • Extension lifecycle                               │ │
│  └──────────────────────────────────────────────────────┘ │
└───────────┬───────────────────────────────────────────────┘
            │
            ▼
┌───────────────────────────────────────────────────────────┐
│                   Content Scripts                          │
│  ┌──────────────────────────────────────────────────────┐ │
│  │  • Page content extraction                           │ │
│  │  • Text selection handling                           │ │
│  │  • YouTube caption extraction                        │ │
│  │  • Floating button injection                        │ │
│  └──────────────────────────────────────────────────────┘ │
└───────────┬───────────────────────────────────────────────┘
            │
            ▼
┌───────────────────────────────────────────────────────────┐
│                      AI Adapter                            │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────────────┐ │
│  │  Mock Mode   │  │ On-Device    │  │   Cloud Mode    │ │
│  │ (Heuristics) │  │   (Future)   │  │ (OpenAI/Gemini) │ │
│  └──────────────┘  └──────────────┘  └─────────────────┘ │
└───────────────────────────────────────────────────────────┘
```

## Composants principaux

### 1. Background Service Worker

**Fichier** : `src/background/background.ts`

**Responsabilités** :
- Gestion du cycle de vie de l'extension
- Routage des messages entre composants
- Ouverture et gestion du side panel
- Stockage des paramètres utilisateur

**API utilisées** :
- `chrome.action.onClicked` : Détection du clic sur l'icône
- `chrome.sidePanel.open()` : Ouverture du panneau latéral
- `chrome.runtime.onMessage` : Réception de messages
- `chrome.storage.sync` : Stockage des paramètres

### 2. Content Scripts

**Fichiers** :
- `src/content-scripts/content.ts`
- `src/content-scripts/content.css`

**Responsabilités** :
- Extraction du contenu principal des pages web
- Détection et gestion de la sélection de texte
- Injection et gestion du bouton flottant
- Extraction des sous-titres YouTube

**Techniques d'extraction** :
- Sélecteurs prioritaires pour le contenu principal
- Suppression des éléments indésirables (nav, footer, ads)
- Normalisation du texte
- Comptage de mots et extraction de titre

### 3. Side Panel (Interface React)

**Fichiers** :
- `src/sidebar/App.tsx` : Composant principal
- `src/sidebar/index.tsx` : Point d'entrée
- `src/sidebar/index.css` : Styles

**Vues** :
1. **Home** : Vue d'accueil avec boutons d'action
2. **Summary** : Affichage des résultats de résumé
3. **Explanation** : Affichage des explications
4. **Settings** : Configuration de l'extension

**État** :
- `viewMode` : Vue actuelle
- `loading` : État de chargement
- `summaryResult` : Résultat du résumé
- `explanationResult` : Résultat de l'explication
- `settings` : Paramètres utilisateur
- `error` : Messages d'erreur

### 4. AI Adapter

**Fichier** : `src/adapter/adapter.ts`

**Architecture** :
```typescript
interface AIAdapter {
  summarizeText(text: string, options?: Options): Promise<SummaryResult>
  explainText(text: string, options?: Options): Promise<ExplanationResult>
  summarizeTranscript(transcript: string, options?: Options): Promise<SummaryResult>
}
```

**Modes** :

#### Mock Mode (Par défaut)
- Fonctionne hors ligne
- Basé sur des heuristiques
- Extraction des premières phrases
- Détection de headings et paragraphes importants
- Rapide (< 1s)

#### Cloud Mode (Optionnel)
- Appelle des API externes (OpenAI, Gemini)
- Nécessite une clé API
- Meilleure qualité de résumé
- Plus lent (2-10s selon l'API)

#### On-Device Mode (Futur)
- Modèles locaux (WebLLM, Transformers.js)
- Confidentialité maximale
- Pas de connexion internet requise

### 5. Utilitaires

#### Content Extractor (`src/utils/content-extractor.ts`)

Fonctions :
- `extractPageContent()` : Extraction intelligente du contenu
- `getSelectedText()` : Récupération du texte sélectionné
- `isYouTubePage()` : Détection de page YouTube
- `getYouTubeVideoId()` : Extraction de l'ID vidéo

#### YouTube Extractor (`src/utils/youtube-extractor.ts`)

Méthodes d'extraction :
1. **DOM Captions** : Extraction depuis les éléments de sous-titres
2. **Transcript Button** : Clic sur le bouton transcript
3. **Description Fallback** : Utilisation de la description vidéo

#### Messaging (`src/utils/messaging.ts`)

Types de messages :
- `EXTRACT_PAGE_CONTENT` : Demande d'extraction de contenu
- `EXTRACT_YOUTUBE_CAPTIONS` : Demande de sous-titres
- `OPEN_SIDE_PANEL` : Ouverture du panneau
- `SUMMARIZE_PAGE` : Demande de résumé
- `EXPLAIN_TEXT` : Demande d'explication

## Flux de données

### Résumer une page

```
1. User clicks toolbar icon
   ↓
2. Background opens side panel
   ↓
3. User clicks "Résumer la page"
   ↓
4. Sidebar sends EXTRACT_PAGE_CONTENT to content script
   ↓
5. Content script extracts page content
   ↓
6. Content script returns {success, content, title, wordCount}
   ↓
7. Sidebar calls aiAdapter.summarizeText(content)
   ↓
8. AI Adapter processes and returns {short, bullets, detailed}
   ↓
9. Sidebar displays result
```

### Expliquer une sélection

```
1. User selects text on page
   ↓
2. Content script detects selection
   ↓
3. Content script shows floating button
   ↓
4. User clicks "Expliquer"
   ↓
5. Content script sends OPEN_SIDE_PANEL with text
   ↓
6. Sidebar receives message and calls aiAdapter.explainText(text)
   ↓
7. AI Adapter returns {explanation}
   ↓
8. Sidebar displays explanation
```

### Résumer une vidéo YouTube

```
1. User on YouTube video page
   ↓
2. User clicks "Résumer la vidéo"
   ↓
3. Sidebar sends EXTRACT_YOUTUBE_CAPTIONS to content script
   ↓
4. Content script checks if YouTube page
   ↓
5. Content script extracts captions (multiple methods)
   ↓
6. Content script returns {success, captions, videoTitle, videoId}
   ↓
7. Sidebar calls aiAdapter.summarizeTranscript(captions)
   ↓
8. AI Adapter returns {short, bullets}
   ↓
9. Sidebar displays result
```

## Gestion des erreurs

### Stratégie
1. **Validation** : Vérifier les entrées avant traitement
2. **Try-Catch** : Entourer les opérations risquées
3. **Messages clairs** : Erreurs en français, explicites
4. **Fallbacks** : Méthodes alternatives si échec
5. **User feedback** : Affichage d'erreurs dans l'UI

### Types d'erreurs gérées
- Page vide ou inaccessible
- Pas de sous-titres YouTube
- Échec d'API cloud
- Timeout de requête
- Permissions manquantes

## Sécurité et confidentialité

### Permissions minimales
```json
{
  "permissions": ["activeTab", "scripting", "storage", "sidePanel"],
  "host_permissions": ["<all_urls>"]
}
```

### Isolation
- Content scripts isolés du contexte de page
- Pas d'eval() ou de code inline
- CSP strict dans le manifest

### Données
- Stockage local uniquement (chrome.storage.sync)
- Pas de tracking ou analytics
- Mode hors ligne par défaut
- Consentement explicite pour le cloud

## Performance

### Optimisations
- **Code splitting** : Vite sépare automatiquement les chunks
- **Tree shaking** : Suppression du code inutilisé
- **Lazy loading** : Chargement à la demande
- **Minification** : Build optimisé pour production

### Métriques cibles
- Résumé Mock : < 5s
- Résumé Cloud : < 10s
- Extraction de contenu : < 1s
- Taille du bundle : < 200KB (gzipped)

## Build et déploiement

### Processus de build

```bash
npm run build
```

Étapes :
1. Vite compile TypeScript → JavaScript
2. Vite bundle React + dépendances
3. Vite optimise et minifie
4. Script copie manifest.json vers dist/
5. Script copie icônes vers dist/

### Structure du build

```
dist/
├── background.js          # Service worker
├── content.js             # Content script
├── sidebar.js             # React app bundled
├── sidebar.css            # Styles
├── manifest.json          # Extension manifest
├── icons/                 # Extension icons
└── src/sidebar/index.html # Sidebar HTML
```

### Packaging

```bash
npm run package
```

Crée `build.zip` prêt pour installation Chrome.

## Technologies utilisées

| Technologie | Version | Usage |
|-------------|---------|-------|
| React | 18.3.1 | Interface utilisateur |
| TypeScript | 5.5.3 | Typage statique |
| Vite | 5.3.1 | Build tool |
| Chrome API | MV3 | Extension platform |

## Évolutions futures

### Court terme (v0.2.0)
- Intégration de modèles locaux (WebLLM)
- Amélioration du résumeur Mock
- Export des résumés (PDF, Markdown)

### Moyen terme (v0.3.0)
- Historique des résumés
- Synchronisation entre appareils
- Support multilingue avancé

### Long terme (v1.0.0)
- Intégrations tierces (Notion, Evernote)
- Personnalisation avancée
- Analytics de temps économisé

---

**Version** : 1.0  
**Date** : 15 octobre 2025  
**Mainteneur** : Abdellah Boumechouene

