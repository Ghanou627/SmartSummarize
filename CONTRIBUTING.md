# Guide de contribution à SmartSummarize

Merci de votre intérêt pour contribuer à SmartSummarize ! Ce document fournit des directives pour contribuer au projet.

## Code de conduite

En participant à ce projet, vous vous engagez à maintenir un environnement respectueux et accueillant pour tous. Soyez courtois, professionnel et constructif dans vos interactions.

## Comment contribuer

### Signaler des bugs

Si vous trouvez un bug, veuillez créer une issue sur GitHub avec les informations suivantes :

- Description claire et concise du problème
- Étapes pour reproduire le bug
- Comportement attendu vs comportement observé
- Captures d'écran si applicable
- Version de Chrome et du système d'exploitation
- Version de l'extension

### Proposer des fonctionnalités

Pour proposer une nouvelle fonctionnalité :

1. Vérifiez d'abord qu'elle n'existe pas déjà dans les issues
2. Créez une nouvelle issue avec le label "enhancement"
3. Décrivez clairement la fonctionnalité et son utilité
4. Expliquez comment elle s'intègre dans l'architecture existante

### Soumettre des Pull Requests

1. **Fork** le dépôt
2. **Créez une branche** pour votre fonctionnalité : `git checkout -b feature/ma-fonctionnalite`
3. **Committez** vos changements : `git commit -m "feat: ajouter ma fonctionnalité"`
4. **Pushez** vers votre fork : `git push origin feature/ma-fonctionnalite`
5. **Ouvrez une Pull Request** vers la branche `main`

### Standards de code

#### TypeScript/JavaScript

- Utilisez TypeScript pour tout nouveau code
- Suivez les conventions ESLint du projet
- Commentez les fonctions complexes
- Utilisez des noms de variables descriptifs
- Évitez les `any`, préférez les types explicites

#### React

- Utilisez des functional components avec hooks
- Évitez les composants de classe
- Gardez les composants petits et réutilisables
- Utilisez `useState` et `useEffect` de manière appropriée

#### CSS

- Utilisez des noms de classe descriptifs
- Évitez les styles inline sauf pour les styles dynamiques
- Maintenez la cohérence avec le design existant
- Assurez-vous que l'interface est responsive

### Convention de commit

Nous utilisons [Conventional Commits](https://www.conventionalcommits.org/) :

- `feat:` Nouvelle fonctionnalité
- `fix:` Correction de bug
- `docs:` Documentation uniquement
- `style:` Changements de formatage (pas de changement de code)
- `refactor:` Refactoring de code
- `test:` Ajout ou modification de tests
- `chore:` Tâches de maintenance

Exemples :
```
feat: ajouter support pour les sous-titres multilingues
fix: corriger l'extraction de contenu sur Wikipedia
docs: améliorer le README avec des exemples
```

### Tests

Avant de soumettre une PR :

1. Testez manuellement toutes les fonctionnalités affectées
2. Vérifiez qu'il n'y a pas d'erreurs dans la console
3. Testez sur plusieurs sites web différents
4. Vérifiez la checklist dans `docs/test-checklist.md`

### Documentation

- Mettez à jour le README si vous ajoutez une fonctionnalité
- Documentez les nouvelles API ou fonctions
- Ajoutez des commentaires pour le code complexe
- Mettez à jour le CHANGELOG

## Structure du projet

```
SmartSummarize/
├── src/
│   ├── adapter/          # Adaptateur IA (mock, cloud)
│   ├── background/       # Service worker MV3
│   ├── content-scripts/  # Scripts d'extraction
│   ├── sidebar/          # Interface React
│   └── utils/            # Utilitaires
├── dist/                 # Build de production
├── demo/                 # Démo web
├── docs/                 # Documentation
└── scripts/              # Scripts de build
```

## Développement local

### Installation

```bash
git clone https://github.com/votre-username/SmartSummarize.git
cd SmartSummarize
npm install
```

### Développement

```bash
npm run dev        # Mode développement
npm run build      # Build de production
npm run package    # Créer build.zip
```

### Charger l'extension dans Chrome

1. Ouvrez Chrome et allez sur `chrome://extensions/`
2. Activez le "Mode développeur"
3. Cliquez sur "Charger l'extension non empaquetée"
4. Sélectionnez le dossier `dist/`

### Rechargement après modifications

Après avoir modifié le code :

1. Exécutez `npm run build`
2. Allez sur `chrome://extensions/`
3. Cliquez sur l'icône de rechargement de l'extension

## Questions ?

Si vous avez des questions, n'hésitez pas à :

- Ouvrir une issue sur GitHub
- Contacter le mainteneur : boumechoieneabdellah@gmail.com

## Licence

En contribuant à SmartSummarize, vous acceptez que vos contributions soient sous licence MIT.

Merci de contribuer à SmartSummarize ! 🎉

