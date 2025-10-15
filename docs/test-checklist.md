# Test Checklist - SmartSummarize

Ce document contient la liste complète des tests manuels à effectuer pour valider les fonctionnalités de SmartSummarize.

## ✅ Critères d'acceptation minimaux

### 1. Résumer une page

**Objectif** : Vérifier que l'extension peut résumer n'importe quelle page web

**Étapes** :
1. Ouvrir un article de blog ou une page d'actualité (ex: Wikipedia, Medium, blog technique)
2. Cliquer sur l'icône SmartSummarize dans la barre d'outils
3. Le panneau latéral s'ouvre
4. Cliquer sur "Résumer la page"
5. Attendre le résultat (< 5s pour le mode mock)

**Résultat attendu** :
- ✅ Un résumé court de 1-3 phrases est affiché
- ✅ 3-6 points clés sont listés sous forme de bullets
- ✅ Le résumé est cohérent avec le contenu de la page
- ✅ Temps de réponse < 5 secondes (mode mock)

**Statut** : ⬜ À tester

---

### 2. Expliquer une sélection

**Objectif** : Vérifier que l'utilisateur peut sélectionner du texte et obtenir une explication simplifiée

**Étapes** :
1. Ouvrir une page avec du texte technique ou complexe
2. Sélectionner un paragraphe (au moins 50 mots)
3. Un bouton flottant apparaît avec "Résumer" et "Expliquer"
4. Cliquer sur "Expliquer"
5. Le panneau latéral s'ouvre et affiche l'explication

**Résultat attendu** :
- ✅ Le bouton flottant apparaît immédiatement après la sélection
- ✅ Le bouton est bien positionné (au-dessus de la sélection)
- ✅ L'explication est claire et simplifiée (niveau 12 ans)
- ✅ Le panneau latéral s'ouvre automatiquement

**Statut** : ⬜ À tester

---

### 3. Résumer une vidéo YouTube

**Objectif** : Vérifier que l'extension peut extraire et résumer les sous-titres d'une vidéo YouTube

**Étapes** :
1. Ouvrir une vidéo YouTube avec des sous-titres activés
2. Cliquer sur l'icône SmartSummarize
3. Cliquer sur "Résumer la vidéo"
4. Attendre le résultat

**Résultat attendu** :
- ✅ Les sous-titres sont extraits correctement
- ✅ Un résumé court + points clés est généré
- ✅ Si les sous-titres ne sont pas disponibles, un message d'erreur clair est affiché

**Fallback** :
- ✅ Si pas de sous-titres : afficher un message avec instructions pour activer les sous-titres ou uploader un fichier de transcript

**Statut** : ⬜ À tester

---

### 4. Démo web

**Objectif** : Vérifier que la démo web fonctionne sans installer l'extension

**Étapes** :
1. Ouvrir `demo/index.html` dans un navigateur
2. Tester les fonctionnalités de résumé et d'explication
3. Vérifier que l'interface est responsive

**Résultat attendu** :
- ✅ La démo web reproduit les fonctionnalités principales
- ✅ Interface responsive (mobile, tablette, desktop)
- ✅ Pas d'erreurs dans la console

**Statut** : ⬜ À tester

---

## 🔧 Tests fonctionnels détaillés

### Interface utilisateur

#### Panneau latéral
- [ ] Le panneau s'ouvre correctement au clic sur l'icône
- [ ] Le header affiche le logo et le bouton paramètres
- [ ] Les boutons "Résumer la page" et "Résumer la vidéo" sont visibles
- [ ] L'info-box avec l'astuce est affichée
- [ ] Le bouton retour fonctionne dans les vues résultat/explication

#### Bouton flottant de sélection
- [ ] Apparaît uniquement si la sélection > 10 caractères
- [ ] Disparaît quand on clique ailleurs
- [ ] Bien positionné au-dessus de la sélection
- [ ] Les boutons "Résumer" et "Expliquer" sont cliquables
- [ ] Animation de fadeIn fluide

#### Paramètres
- [ ] Le bouton paramètres ouvre la vue paramètres
- [ ] Les 3 modes IA sont disponibles (mock, on-device, cloud)
- [ ] Le sélecteur de langue fonctionne
- [ ] Le sélecteur de ton fonctionne
- [ ] Les changements sont sauvegardés dans chrome.storage

### Fonctionnalités IA

#### Mode Mock
- [ ] Résume correctement un article court (< 500 mots)
- [ ] Résume correctement un article long (> 2000 mots)
- [ ] Extrait des points clés pertinents
- [ ] Génère une explication simplifiée
- [ ] Fonctionne hors ligne (pas de requête réseau)

#### Mode Cloud (si configuré)
- [ ] Demande le consentement au premier usage
- [ ] Envoie correctement la requête à l'API
- [ ] Affiche un spinner pendant le traitement
- [ ] Gère les erreurs d'API (clé invalide, quota dépassé)
- [ ] Résultats de meilleure qualité que le mode mock

### Gestion des erreurs

- [ ] Erreur si la page est vide ou non accessible
- [ ] Erreur si YouTube n'a pas de sous-titres
- [ ] Erreur si l'API cloud échoue
- [ ] Messages d'erreur clairs et en français
- [ ] Possibilité de réessayer après une erreur

### Performance

- [ ] Résumé de page < 5s (mode mock)
- [ ] Résumé de page < 10s (mode cloud)
- [ ] Pas de freeze de l'interface pendant le traitement
- [ ] Spinner visible pendant le chargement
- [ ] Extraction de contenu rapide (< 1s)

### Compatibilité

#### Pages web
- [ ] Fonctionne sur Wikipedia
- [ ] Fonctionne sur Medium
- [ ] Fonctionne sur des blogs WordPress
- [ ] Fonctionne sur des sites d'actualités
- [ ] Gère les pages avec beaucoup de JavaScript

#### YouTube
- [ ] Fonctionne sur youtube.com/watch
- [ ] Détecte correctement les vidéos sans sous-titres
- [ ] Extrait les sous-titres en français
- [ ] Extrait les sous-titres en anglais
- [ ] Gère les sous-titres auto-générés

### Sécurité et confidentialité

- [ ] Modale de consentement s'affiche en mode cloud
- [ ] Possibilité de refuser le consentement
- [ ] Pas de requêtes réseau en mode mock
- [ ] Pas de données stockées sans consentement
- [ ] Permissions Chrome minimales

## 📊 Tests de régression

À effectuer après chaque modification majeure :

1. [ ] Installer l'extension depuis build.zip
2. [ ] Tester résumé de page sur 3 sites différents
3. [ ] Tester explication de sélection
4. [ ] Tester résumé YouTube
5. [ ] Vérifier les paramètres
6. [ ] Vérifier la modale de consentement
7. [ ] Vérifier qu'il n'y a pas d'erreurs dans la console

## 🐛 Bugs connus

_(À remplir au fur et à mesure des tests)_

- Aucun bug connu pour le moment

## 📝 Notes de test

_(Espace pour les notes des testeurs)_

---

**Dernière mise à jour** : 15 octobre 2025  
**Version testée** : 0.1.0  
**Testeur** : _À remplir_

