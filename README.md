# 🎬 PopFlix – Mini-Projet Cinéma

Site web pour découvrir les films à l'affiche, rechercher un film et consulter sa fiche, avec un thème de Noël.
Données : [OMDb API](https://www.omdbapi.com/).

**Dépôt GitHub :** https://github.com/ayakhlefanas93-cmd/popflix

## Fonctionnalités

- **Accueil (`index.html`)** : 5 films populaires, section Films de Noël, bouton « Charger plus », historique des films consultés (localStorage).
- **Recherche (`search.html`)** : résultats en temps réel pendant la saisie, sans rechargement de la page, bouton « Charger plus ».
- **Fiche film (`movie.html`)** : titre, affiche, résumé complet, genres, acteurs, notes, date de sortie DVD (jj/mm/aaaa).
- **Design** : noir et rouge, responsive mobile-first, accessible (textes alternatifs, navigation au clavier, contraste).

## Installation

Prérequis : Node.js 20.19 ou plus récent.

```bash
npm install
npm start
```

Le site s'ouvre sur http://localhost:5173.

Clé API : demander une clé gratuite sur https://www.omdbapi.com/apikey.aspx, puis la mettre dans `src/config.js`.

## Scripts

| Commande | Rôle |
| --- | --- |
| `npm start` | Serveur de développement |
| `npm run build` | Version de production dans `dist/` |
| `npm test` | Tests unitaires |

## Organisation du code

```
src/
├── config.js      clé API et listes de films
├── api/           appels à l'API OMDb
├── models/        classe Movie
├── features/      recherche et sections de films
├── components/    éléments d'interface
├── storage/       historique (localStorage)
├── theme/         neige et guirlande
├── utils/         fonctions utilitaires
├── pages/         un script par page
└── styles/        CSS
```

## Technologies

JavaScript (modules ES, classes, async/await, fetch), Vite, lodash-es, HTML, CSS.

## Git

- `main` : version stable
- `develop` : intégration
- `feature/*`, `fix/*`, `docs/*` : une branche par fonctionnalité
- Commits au format Conventional Commits

## Crédits

- Données et affiches : [OMDb API](https://www.omdbapi.com/)
- Photo de fond : marché de Noël de la Grand'Place de Lille