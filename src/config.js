/**
 * Configuration centrale de l'application.
 * C'est le SEUL fichier à modifier pour brancher votre clé OMDb.
 */

// 1. Demandez une clé gratuite sur https://www.omdbapi.com/apikey.aspx
// 2. Validez-la grâce au lien reçu par e-mail
// 3. Remplacez la valeur ci-dessous par votre clé
export const OMDB_API_KEY = 'VOTRE_CLE_API';

export const OMDB_BASE_URL = 'https://www.omdbapi.com/';

/** Nombre de films affichés à chaque chargement sur la page d'accueil. */
export const HOME_PAGE_SIZE = 5;

/** Délai (ms) avant de lancer la recherche pendant la saisie. */
export const SEARCH_DEBOUNCE_MS = 400;

/** Nombre minimum de caractères pour lancer une recherche. */
export const SEARCH_MIN_LENGTH = 3;

/** Nombre maximum de films gardés dans l'historique. */
export const HISTORY_MAX_ITEMS = 12;

/**
 * OMDb ne propose pas de "tendances" : on définit donc notre propre
 * sélection de films populaires (identifiants IMDb).
 * Les 5 premiers sont affichés au chargement, puis 5 de plus par clic.
 */
export const POPULAR_MOVIE_IDS = [
  'tt15239678', // Dune : Deuxième partie
  'tt15398776', // Oppenheimer
  'tt6263850', // Deadpool & Wolverine
  'tt22022452', // Vice-Versa 2
  'tt9362722', // Spider-Man : Across the Spider-Verse
  'tt1517268', // Barbie
  'tt1745960', // Top Gun : Maverick
  'tt1630029', // Avatar : La Voie de l'eau
  'tt10872600', // Spider-Man : No Way Home
  'tt6718170', // Super Mario Bros. le film
  'tt0816692', // Interstellar
  'tt1375666', // Inception
  'tt0468569', // The Dark Knight
  'tt4154796', // Avengers : Endgame
  'tt7286456', // Joker
  'tt1160419', // Dune
  'tt6751668', // Parasite
  'tt2015381', // Les Gardiens de la Galaxie
  'tt2380307', // Coco
  'tt0245429', // Le Voyage de Chihiro
  'tt0133093', // Matrix
  'tt0120737', // Le Seigneur des anneaux : La Communauté de l'anneau
  'tt0110912', // Pulp Fiction
  'tt0109830', // Forrest Gump
  'tt0111161', // Les Évadés
];

/** Sélection de films de Noël affichée sur la page d'accueil. */
export const CHRISTMAS_MOVIE_IDS = [
  'tt0099785', // Maman, j'ai raté l'avion !
  'tt0170016', // Le Grinch (2000)
  'tt0319343', // Elfe
  'tt0338348', // Le Pôle Express
  'tt4729430', // La Légende de Klaus
  'tt0104431', // Maman, j'ai encore raté l'avion !
  'tt2709692', // Le Grinch (2018)
  'tt0107688', // L'Étrange Noël de Monsieur Jack
  'tt0314331', // Love Actually
  'tt1430607', // Mission : Noël
];
