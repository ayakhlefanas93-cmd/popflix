# 🎬 PopFlix – Mini-Projet Cinéma

Application web permettant aux clients d'un cinéma de village de découvrir les films
à l'affiche, de rechercher un film et d'en consulter la fiche détaillée.
Les données proviennent de l'API [OMDb](https://www.omdbapi.com/).

**Dépôt GitHub :** https://github.com/VOTRE_PSEUDO/popflix <!-- à remplacer par le lien de votre dépôt -->

## Fonctionnalités

| Page | Contenu |
| --- | --- |
| `index.html` | Les **5 films populaires** et une section **Films de Noël**, (affiche, titre, année, petit résumé, lien « En savoir plus »), bouton **« Charger plus de films »** (5 par 5), et **historique des films consultés** |
| `search.html` | Recherche **en temps réel** pendant la saisie, **sans rechargement de page**, bouton **« Charger plus de résultats »** |
| `movie.html` | Titre, affiche, **résumé complet**, genres, réalisateur, acteurs, **notes** (IMDb, Rotten Tomatoes, Metacritic) et **date de sortie DVD** au format jj/mm/aaaa |

- **Historique** : chaque film consulté est sauvegardé dans le `localStorage` (12 derniers, sans doublon) et affiché sur l'accueil, avec un bouton pour l'effacer.
- **Thème de Noël** : maison en bonbons qui sert de bouton « Accueil », bonhomme en pain d'épices qui mange du popcorn, barre de recherche décorée sur l'accueil, photo de marché de Noël en fond d'écran (`public/decor/fond-noel.jpg`, assombrie et teintée de rouge), images SVG dans `public/decor/`, logo PopFlix 100 % CSS avec bonnet de Noël, guirlande lumineuse, neige légère (désactivée si « réduire les animations » est activé), étoiles qui scintillent. Couleurs noir et rouge, toutes dans les variables `:root` de `src/styles/main.css`.
- **Responsive mobile-first** : 2 colonnes sur mobile, 3 sur tablette, 5 sur ordinateur.
- **Accessibilité** : HTML sémantique, lien d'évitement, `lang="fr"`, textes alternatifs, zones `aria-live` pour les chargements et erreurs, focus visible, gestion du focus après « Charger plus », respect de `prefers-reduced-motion`.

## Installation et lancement

Prérequis : [Node.js](https://nodejs.org/) 20.19 ou plus récent (version LTS conseillée).

```bash
npm install      # installe Vite et lodash-es
npm start        # lance le serveur de développement → http://localhost:5173
```

Autres scripts :

```bash
npm run build    # génère la version de production dans dist/
npm run preview  # sert le dossier dist/
npm test         # lance les tests unitaires (node --test)
```

### Clé API OMDb

1. Demander une clé gratuite sur https://www.omdbapi.com/apikey.aspx (offre « FREE »).
2. Cliquer sur le lien d'activation reçu par e-mail.
3. Coller la clé dans `src/config.js` :

```js
export const OMDB_API_KEY = 'votre_cle';
```

## Organisation du code

```
├── index.html / search.html / movie.html   une page = un point d'entrée = un bundle
├── vite.config.js                          configuration multi-pages du bundler
├── public/                                 favicon et affiche de remplacement
├── src/
│   ├── config.js              clé API, sélection des films populaires, réglages
│   ├── api/OmdbClient.js      classe d'accès à l'API (fetch, async/await, erreurs)
│   ├── models/Movie.js        classe Movie : nettoie et formate les données OMDb
│   ├── features/MovieSearch.js état de la recherche (pagination, annulation)
│   ├── features/MovieShowcase.js section de films avec « Charger plus » (populaires, Noël)
│   ├── storage/HistoryStore.js historique dans le localStorage
│   ├── theme/christmas.js     décorations de Noël (neige, guirlande)
│   ├── components/            éléments d'interface réutilisables (cartes, fiche, messages)
│   ├── utils/                 fonctions utilitaires (DOM, dates, textes)
│   ├── pages/                 un script par page : home.js, search.js, movie.js
│   └── styles/main.css        styles mobile-first
└── tests/                     tests unitaires (node:test)
```

Choix techniques :

- **Vite** comme bundler : un bundle JS par page, le code partagé est mis en commun automatiquement.
- **Modules ES** (`import` / `export`) pour découper le code.
- **Classes** (`OmdbClient`, `Movie`, `MovieSearch`, `HistoryStore`, `StatusMessage`) avec champs privés `#`.
- **fetch + async/await**, `Promise.allSettled` pour charger les films en parallèle, `AbortController` pour annuler une recherche dépassée.
- **lodash-es** (`debounce`) pour ne pas interroger l'API à chaque touche.
- OMDb ne fournit pas de « tendances » : la liste des films populaires est définie dans `src/config.js`.

## Git

- `main` : version stable rendue.
- `develop` : branche d'intégration.
- `feature/*`, `fix/*`, `docs/*` : une branche par fonctionnalité, fusionnée dans `develop` (merge `--no-ff`).
- Messages au format [Conventional Commits](https://www.conventionalcommits.org/) : `feat(search): ...`, `fix(test): ...`, `style: ...`.
