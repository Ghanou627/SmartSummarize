# SmartSummarize

Une extension Chrome (Manifest V3) qui résume et explique n'importe quelle page web ou vidéo YouTube rapidement.

**[Dépôt GitHub](https://github.com/Ghanou627/SmartSummarize)** | **[Démo Web](https://ghanou627.github.io/SmartSummarize/demo/)**

## 🎯 Fonctionnalités

- **Résumer une page** : Génère un résumé court (1-3 phrases) + points clés (3-6 bullets) de n'importe quelle page web
- **Expliquer du texte** : Sélectionnez du texte et obtenez une explication simplifiée (niveau 12 ans)
- **Résumer une vidéo YouTube** : Extrait et résume les sous-titres des vidéos YouTube
- **Modes IA multiples** : Mock (hors ligne), Sur l'appareil, ou Cloud (OpenAI/Gemini)
- **Respect de la vie privée** : Mode hors ligne par défaut, consentement explicite pour le mode cloud

## 🚀 Installation rapide

### Option 1 : Installer depuis le ZIP (recommandé)

1. Téléchargez le fichier `build.zip` depuis les releases
2. Ouvrez Chrome et allez sur `chrome://extensions/`
3. Activez le "Mode développeur" (coin supérieur droit)
4. Cliquez sur "Charger l'extension non empaquetée"
5. Sélectionnez le dossier extrait du ZIP
6. L'extension est maintenant installée !

### Option 2 : Construire depuis les sources

```bash
# Cloner le dépôgit clone https://github.com/Ghanou627/SmartSummarize.git SmartSummarize

# Installer les dépendances
npm install

# Construire l'extension
npm run build

# Le dossier dist/ contient maintenant l'extension prête à être chargée
```

Ensuite, suivez les étapes 2-6 de l'Option 1 en sélectionnant le dossier `dist/`.

## 📖 Utilisation

### Résumer une page

1. Cliquez sur l'icône SmartSummarize dans la barre d'outils
2. Le panneau latéral s'ouvre
3. Cliquez sur "Résumer la page"
4. Obtenez un résumé court + points clés en quelques secondes

### Expliquer du texte sélectionné

1. Sélectionnez du texte sur n'importe quelle page
2. Un bouton flottant apparaît avec "Résumer" et "Expliquer"
3. Cliquez sur "Expliquer" pour obtenir une explication simplifiée

### Résumer une vidéo YouTube

1. Ouvrez une vidéo YouTube
2. Cliquez sur l'icône SmartSummarize
3. Cliquez sur "Résumer la vidéo"
4. L'extension extrait les sous-titres et génère un résumé

## ⚙️ Configuration

### Modes IA

L'extension supporte trois modes :

- **Mock (par défaut)** : Utilise un résumeur basique basé sur des heuristiques. Fonctionne hors ligne, aucune clé API requise.
- **Sur l'appareil** : Traitement local (à implémenter avec des modèles locaux)
- **Cloud** : Utilise OpenAI ou Gemini pour de meilleurs résultats (nécessite une clé API)

### Configuration du mode Cloud

1. Copiez `.env.example` vers `.env`
2. Ajoutez votre clé API :

```env
AI_MODE=cloud
AI_PROVIDER=openai
OPENAI_API_KEY=votre_clé_api_ici
```

3. Reconstruisez l'extension : `npm run build`

**Note** : Le mode Cloud envoie le contenu des pages à des services externes. Un consentement explicite est demandé lors de l'activation.

## 🏗️ Architecture

```
SmartSummarize/
├── src/
│   ├── adapter/          # Adaptateur IA (mock, cloud)
│   ├── background/       # Service worker (MV3)
│   ├── content-scripts/  # Scripts d'extraction de contenu
│   ├── sidebar/          # Interface React du panneau latéral
│   └── utils/            # Utilitaires
├── dist/                 # Build de production
├── demo/                 # Démo web
├── docs/                 # Documentation
├── icons/                # Icônes de l'extension
└── scripts/              # Scripts de build
```

### Composants principaux

- **Background Service Worker** : Gère les messages entre content scripts et sidebar
- **Content Script** : Extrait le contenu des pages et gère la sélection de texte
- **Sidebar (React)** : Interface utilisateur principale
- **AI Adapter** : Abstraction pour différents modes IA (mock, cloud)

## 🧪 Tests

Consultez [docs/test-checklist.md](docs/test-checklist.md) pour la liste complète des tests manuels.

### Tests rapides

1. **Résumer une page** : Ouvrez un article de blog et cliquez sur "Résumer la page"
2. **Sélection** : Sélectionnez du texte et utilisez le bouton flottant
3. **YouTube** : Ouvrez une vidéo YouTube et cliquez sur "Résumer la vidéo"

## 📦 Scripts disponibles

```bash
npm run dev        # Mode développement avec Vite
npm run build      # Construire l'extension
npm run package    # Créer build.zip
```

## 🔒 Confidentialité

- **Mode Mock** : Toutes les données restent sur votre appareil
- **Mode Cloud** : Les textes sont envoyés à OpenAI ou Gemini
- Aucune donnée n'est collectée ou stockée par SmartSummarize
- Consentement explicite requis pour le mode Cloud

## 🛠️ Développement

### Prérequis

- Node.js 18+
- npm ou pnpm
- Chrome/Chromium

### Workflow de développement

1. Clonez le dépôt
2. Installez les dépendances : `npm install`
3. Construisez : `npm run build`
4. Chargez le dossier `dist/` dans Chrome
5. Modifiez le code source
6. Reconstruisez et rechargez l'extension

## 📝 Roadmap

- [x] Résumé de page basique (mock)
- [x] Explication de texte sélectionné
- [x] Résumé de vidéo YouTube
- [x] Interface utilisateur React
- [ ] Adaptateur cloud (OpenAI/Gemini)
- [ ] Modèles sur l'appareil
- [ ] Support multilingue amélioré
- [ ] Export des résumés (PDF, Markdown)

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez consulter [CONTRIBUTING.md](CONTRIBUTING.md) pour les directives.

## 📄 Licence

MIT License - voir [LICENSE](LICENSE) pour les détails.

## 👤 Auteur

**Abdellah Boumechouene**
- Email: boumechoieneabdellah@gmail.com

## 🙏 Remerciements

- Icônes par [Lucide](https://lucide.dev/)
- Construit avec [Vite](https://vitejs.dev/) et [React](https://react.dev/)
- Inspiré par les meilleures pratiques de Chrome Extensions MV3

---

**Budget du projet** : $500-$1200 (MVP)

**Statut** : En développement actif (Milestone 1/4 complété)

