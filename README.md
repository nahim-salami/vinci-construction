# VINCI Construction — clone pédagogique

Reproduction **à but pédagogique** de la page d'accueil de VINCI Construction et de
plusieurs pages associées. Site statique (HTML / CSS / JavaScript, sans dépendance
ni build).

> ⚠️ Projet éducatif, sans affiliation avec VINCI. Le copywriting est original ou en
> _Lorem ipsum_, et les images sont libres de droits (Unsplash).

## Fonctionnalités

- Design corporate fidèle (accent rouge signature, typographies Archivo / Inter)
- Menu responsive (burger), sous-menus, header masqué au défilement
- Compteurs animés, apparition des blocs au scroll, retour en haut
- **Carte interactive** de la présence internationale (5 régions cliquables)
- Page **Actualités** avec filtres par catégorie + page **article** détaillée
- Formulaire de contact avec validation (démo)
- **Version bilingue** FR / EN

## Structure

```
├── index.html                     accueil (FR)
├── qui-nous-sommes.html
├── carrieres.html
├── actualites.html · article.html
├── carte.html                     carte interactive
├── css/   style.css · pages.css
├── js/    main.js · carte.js · carte.en.js · news.js
└── en/    version anglaise (index, qui-nous-sommes, carrieres, actualites, article, carte)
```

## Lancer en local

```bash
python -m http.server 5500
# puis http://localhost:5500
```

## Déploiement

Site statique, déployé sur **Vercel** (aucune étape de build).
