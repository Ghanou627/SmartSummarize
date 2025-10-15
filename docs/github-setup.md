# Guide de publication sur GitHub

Ce guide explique comment publier SmartSummarize sur GitHub.

## Méthode 1 : Depuis le projet local

### Prérequis
- Compte GitHub
- Git installé
- GitHub CLI (`gh`) installé (optionnel)

### Étapes

#### 1. Créer un nouveau dépôt sur GitHub

1. Allez sur https://github.com/new
2. Nom du dépôt : `SmartSummarize`
3. Description : `Chrome Extension MV3 to summarize and explain any page or YouTube video quickly`
4. Visibilité : **Public**
5. **Ne pas** initialiser avec README, .gitignore ou LICENSE (ils existent déjà)
6. Cliquez sur "Create repository"

#### 2. Lier le dépôt local au dépôt GitHub

```bash
cd /path/to/SmartSummarize

# Ajouter le remote
git remote add origin https://github.com/VOTRE-USERNAME/SmartSummarize.git

# Vérifier
git remote -v

# Pousser le code
git push -u origin main
```

#### 3. Créer une release

```bash
# Créer un tag pour la version 0.1.0
git tag -a v0.1.0 -m "Release v0.1.0 - Initial MVP"

# Pousser le tag
git push origin v0.1.0
```

Ensuite sur GitHub :
1. Allez dans "Releases"
2. Cliquez sur "Draft a new release"
3. Sélectionnez le tag `v0.1.0`
4. Titre : `v0.1.0 - Initial MVP`
5. Description : Copiez le contenu de CHANGELOG.md pour v0.1.0
6. Attachez le fichier `build.zip`
7. Cliquez sur "Publish release"

## Méthode 2 : Avec GitHub CLI

```bash
cd /path/to/SmartSummarize

# Se connecter à GitHub
gh auth login

# Créer le dépôt
gh repo create SmartSummarize --public --source=. --remote=origin --push

# Créer une release avec le build.zip
gh release create v0.1.0 build.zip \
  --title "v0.1.0 - Initial MVP" \
  --notes-file CHANGELOG.md
```

## Méthode 3 : Depuis l'archive tar.gz

Si vous avez reçu `SmartSummarize-complete.tar.gz` :

```bash
# Extraire l'archive
tar -xzf SmartSummarize-complete.tar.gz
cd SmartSummarize

# Suivre la Méthode 1 ou 2 ci-dessus
```

## Configuration du dépôt GitHub

### Topics suggérés
Ajoutez ces topics au dépôt pour améliorer la découvrabilité :
- `chrome-extension`
- `manifest-v3`
- `summarization`
- `ai`
- `youtube`
- `react`
- `typescript`
- `vite`

### GitHub Pages (pour la démo web)

1. Allez dans "Settings" > "Pages"
2. Source : "Deploy from a branch"
3. Branch : `main`
4. Folder : `/demo`
5. Cliquez sur "Save"

La démo sera accessible sur : `https://VOTRE-USERNAME.github.io/SmartSummarize/`

### Protection de la branche main

1. Allez dans "Settings" > "Branches"
2. Ajoutez une règle pour `main`
3. Activez :
   - Require pull request reviews before merging
   - Require status checks to pass before merging

## Fichiers à mettre à jour après publication

### README.md

Remplacez les placeholders :
```markdown
- [GitHub Repository](https://github.com/VOTRE-USERNAME/SmartSummarize)
- [Web Demo](https://VOTRE-USERNAME.github.io/SmartSummarize/demo/)
```

Par vos vraies URLs.

### pitch.txt

Mettez à jour les liens dans la section "Try it out".

## Checklist de publication

- [ ] Dépôt créé sur GitHub
- [ ] Code poussé sur `main`
- [ ] Tag v0.1.0 créé
- [ ] Release v0.1.0 publiée avec build.zip
- [ ] Topics ajoutés au dépôt
- [ ] GitHub Pages configuré pour la démo
- [ ] README.md mis à jour avec les vraies URLs
- [ ] pitch.txt mis à jour
- [ ] Description du dépôt remplie
- [ ] LICENSE visible sur GitHub
- [ ] .gitignore fonctionne (node_modules/ non poussé)

## Commandes utiles

```bash
# Voir l'historique des commits
git log --oneline --graph

# Voir les fichiers suivis
git ls-files

# Voir la taille du dépôt
du -sh .git

# Créer un nouveau tag
git tag -a v0.2.0 -m "Release v0.2.0"
git push origin v0.2.0

# Mettre à jour le remote
git remote set-url origin https://github.com/NOUVEAU-USERNAME/SmartSummarize.git
```

## Support

Si vous rencontrez des problèmes, consultez :
- [GitHub Docs - Creating a repository](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub Docs - Managing releases](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)
- [GitHub CLI Manual](https://cli.github.com/manual/)

---

**Note** : Remplacez `VOTRE-USERNAME` par votre nom d'utilisateur GitHub réel dans tous les exemples.

