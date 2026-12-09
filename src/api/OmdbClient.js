import { OMDB_API_KEY, OMDB_BASE_URL } from '../config.js';
import { Movie } from '../models/Movie.js';

const PLACEHOLDER_KEY = 'VOTRE_CLE_API';

/** Traductions des messages d'erreur renvoyés par OMDb. */
const ERROR_MESSAGES = {
  'Movie not found!': 'Aucun film ne correspond à cette recherche.',
  'Too many results.': 'Trop de résultats : précisez votre recherche.',
  'Incorrect IMDb ID.': "Ce film n'existe pas.",
  'Invalid API key!': 'Clé API OMDb invalide : vérifiez src/config.js.',
  'Request limit reached!': 'Limite de requêtes OMDb atteinte pour aujourd’hui.',
};

/** Erreur "métier" dont le message peut être affiché tel quel à l'utilisateur. */
export class OmdbError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OmdbError';
  }
}

/**
 * Client de l'API OMDb : centralise la construction des URL,
 * les appels fetch et la gestion des erreurs.
 */
export class OmdbClient {
  #apiKey;
  #baseUrl;

  constructor(apiKey = OMDB_API_KEY, baseUrl = OMDB_BASE_URL) {
    this.#apiKey = apiKey;
    this.#baseUrl = baseUrl;
  }

  get hasApiKey() {
    return Boolean(this.#apiKey) && this.#apiKey !== PLACEHOLDER_KEY;
  }

  /**
   * Requête générique vers OMDb.
   * @param {Record<string, string | number>} params
   * @param {AbortSignal} [signal] permet d'annuler la requête
   */
  async #request(params, signal) {
    if (!this.hasApiKey) {
      throw new OmdbError(
        'Clé API manquante : ajoutez votre clé OMDb dans src/config.js.',
      );
    }

    const url = new URL(this.#baseUrl);
    url.search = new URLSearchParams({ apikey: this.#apiKey, ...params });

    let response;
    try {
      response = await fetch(url, { signal });
    } catch (error) {
      if (error.name === 'AbortError') throw error;
      throw new OmdbError('Impossible de contacter OMDb. Vérifiez votre connexion.');
    }

    // OMDb renvoie 401 pour une clé invalide, avec un JSON explicatif
    const data = await response.json().catch(() => null);

    if (!data) {
      throw new OmdbError(`Erreur du serveur OMDb (${response.status}).`);
    }
    if (data.Response === 'False') {
      throw new OmdbError(ERROR_MESSAGES[data.Error] ?? data.Error);
    }
    return data;
  }

  /**
   * Récupère un film complet par son identifiant IMDb.
   * @param {string} id ex : "tt0816692"
   * @param {{ plot?: 'short' | 'full', signal?: AbortSignal }} [options]
   * @returns {Promise<Movie>}
   */
  async getMovieById(id, { plot = 'short', signal } = {}) {
    const data = await this.#request({ i: id, plot }, signal);
    return new Movie(data);
  }

  /**
   * Récupère plusieurs films en parallèle.
   * Un film en erreur n'empêche pas l'affichage des autres.
   * @param {string[]} ids
   * @returns {Promise<Movie[]>}
   */
  async getMoviesByIds(ids) {
    const results = await Promise.allSettled(ids.map((id) => this.getMovieById(id)));
    const movies = results
      .filter((result) => result.status === 'fulfilled')
      .map((result) => result.value);

    // Si tout a échoué, on remonte la première erreur (ex : clé invalide)
    if (movies.length === 0 && results.length > 0) {
      throw results[0].reason;
    }
    return movies;
  }

  /**
   * Recherche des films par titre (10 résultats par page côté OMDb).
   * @param {string} query
   * @param {number} [page]
   * @param {{ signal?: AbortSignal }} [options]
   * @returns {Promise<{ movies: Movie[], total: number }>}
   */
  async searchMovies(query, page = 1, { signal } = {}) {
    const data = await this.#request({ s: query, type: 'movie', page }, signal);
    return {
      movies: data.Search.map((item) => new Movie(item)),
      total: Number(data.totalResults),
    };
  }
}
