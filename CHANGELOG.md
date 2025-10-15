# Changelog

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

## [0.1.0] - 2025-10-15

### Ajouté

#### Fonctionnalités principales
- Résumé de page web avec résumé court (1-3 phrases) et points clés (3-6 bullets)
- Explication de texte sélectionné avec niveau de simplification (12 ans)
- Résumé de vidéo YouTube via extraction de sous-titres
- Bouton flottant sur sélection de texte avec options "Résumer" et "Expliquer"
- Panneau latéral (side panel) avec interface React moderne

#### Adaptateur IA
- Mode Mock : Résumeur basé sur des heuristiques fonctionnant hors ligne
- Mode Cloud : Support pour OpenAI et Gemini (scaffold, à configurer)
- Architecture modulaire permettant d'ajouter facilement de nouveaux modes

#### Interface utilisateur
- Design moderne avec gradient violet (#4F46E5 à #7C3AED)
- Interface responsive optimisée pour panneau latéral (360px)
- Animations fluides et micro-interactions
- Spinner de chargement pendant le traitement
- Messages d'erreur clairs et en français

#### Paramètres
- Sélection du mode IA (Mock, Sur l'appareil, Cloud)
- Sélecteur de langue (Français, English, Español)
- Sélecteur de ton (Normal, Formel, Décontracté)
- Modale de consentement pour le mode Cloud

#### Extraction de contenu
- Extraction intelligente du contenu principal des pages web
- Suppression automatique des éléments indésirables (nav, footer, ads)
- Extraction de titre et comptage de mots
- Support pour YouTube avec multiples méthodes de fallback
- Extraction de sous-titres, description et titre de vidéo

#### Documentation
- README.md complet avec installation, utilisation et architecture
- Test checklist détaillée (docs/test-checklist.md)
- Guide de contribution (CONTRIBUTING.md)
- Pitch Devpost (pitch.txt)
- Licence MIT

#### Démo et build
- Démo web fonctionnelle (demo/index.html) sans installation requise
- Build ZIP prêt pour installation Chrome Developer mode
- Scripts de build automatisés
- Icônes en 3 tailles (16, 48, 128px)

#### Infrastructure
- Chrome Extension Manifest V3
- Background service worker
- Content scripts avec injection sécurisée
- TypeScript pour la sécurité de type
- Vite pour des builds rapides
- React pour l'interface utilisateur

### Technique

#### Architecture
- Séparation claire entre adapter, background, content-scripts et sidebar
- Utilitaires réutilisables (content-extractor, youtube-extractor, messaging)
- Messages typés pour la communication Chrome
- Gestion d'erreurs robuste

#### Performance
- Résumé < 5s en mode Mock
- Lazy loading des composants lourds
- Extraction de contenu optimisée
- Build optimisé avec tree-shaking

#### Sécurité et confidentialité
- Permissions Chrome minimales
- Mode hors ligne par défaut
- Consentement explicite pour le mode Cloud
- Pas de collecte de données
- Stockage local avec chrome.storage.sync

### Connu

#### Limitations
- L'extraction de sous-titres YouTube dépend de la structure DOM de YouTube
- Le mode Cloud nécessite une configuration manuelle de clé API
- Le résumeur Mock est basique et peut manquer de précision
- Pas de support pour les vidéos sans sous-titres

#### À venir (v0.2.0)
- Intégration de modèles d'IA locaux (WebLLM, Transformers.js)
- Amélioration du résumeur Mock
- Support pour plus de langues
- Export des résumés (PDF, Markdown)
- Statistiques d'utilisation
- Intégrations avec outils de productivité (Notion, Evernote)

## [Unreleased]

### Prévu pour v0.2.0
- Modèles d'IA sur l'appareil
- Personnalisation de la longueur des résumés
- Historique des résumés
- Synchronisation entre appareils
- Mode sombre

---

**Format du changelog** : [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/)  
**Versioning** : [Semantic Versioning](https://semver.org/lang/fr/)

