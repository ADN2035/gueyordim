# Guèyordim

Le blog d'Alain Didier, repris de gueyordim.com (WordPress) en site statique, avec le même design et les mêmes adresses.

## Commandes

- `npm run dev` : voir le site sur son ordinateur
- `npm run build` : compiler dans `dist/`
- `npm run verifier` : après la compilation, contrôler les liens, les images et les adresses d'origine

Avec le domaine gueyordim.com, on compile sans réglage. Dans un sous-dossier de GitHub Pages : `BASE=/gueyordim SITE=https://adn2035.github.io npm run build`.

## Ajouter un article

Créer `src/content/articles/AAAA-MM-JJ-adresse.md` :

```
---
title: "Le titre"
description: "Une vraie phrase, pour Google et les partages."
date: 2027-01-10T12:00:00Z
adresse: "le-titre-en-minuscules"
categories: ["efficacite-personnelle"]
---
Le texte, en Markdown.
```

Pour que l'article ait une image de partage et apparaisse dans « Similaire », ajouter `image:` et déposer `public/vignettes/<adresse>.jpg` (700 × 400). L'adresse ne change plus une fois l'article publié. Les catégories possibles sont dans `src/site.ts` et `src/content.config.ts`.

## Où se trouve quoi

- `src/textes/` : Débuter ici, Livre, Qui suis-je, Ebook Gratuit
- `src/commentaires/` : les anciens commentaires, en lecture seule
- `src/styles/theme.css` : styles des thèmes Varia et Hever d'Automattic (GPL v2 ou ultérieure), à ne pas modifier ; les changements vont dans `ajouts.css`
