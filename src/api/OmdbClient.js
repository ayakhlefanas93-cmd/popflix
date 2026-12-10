import { OMDB_API_KEY, OMDB_BASE_URL } from '../config.js';
import { Movie } from '../models/Movie.js';

const PLACEHOLDER_KEY = 'VOTRE_CLE_API';

const ERROR_MESSAGES = {
  'Movie not found!': 'Aucun film ne correspond à cette recherche.',
  'Too many results.': 'Trop de résultats : précisez votre recherche.',
  'Incorrect IMDb ID.': "Ce film n'existe pas.",
  'Invalid API key!': 'Clé API OMDb invalide : vérifiez src/config.js.',
  'Request limit reached!': 'Limite de requêtes OMDb atteinte pour aujourd’hui.',
};

export class OmdbError extends Error {
  constructor(message) {
    super(message);
    this.name = 'OmdbError';
  }
}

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

    const data = await response.json().catch(() => null);

    if (!data) {
      throw new OmdbError(`Erreur du serveur OMDb (${response.status}).`);
    }
    if (data.Response === 'False') {
      throw new OmdbError(ERROR_MESSAGES[data.Error] ?? data.Error);
    }
    return data;
  }

  async getMovieById(id, { plot = 'short', signal } = {}) {
    const data = await this.#request({ i: id, plot }, signal);
    return new Movie(data);
  }

  async getMoviesByIds(ids) {
    const results = await Promise.allSettled(ids.map((id) => this.getMovieById(id)));
    const movies = results
      .filter((result) => result.status === 'fulfilled')
      .map((result) => result.value);

    if (movies.length === 0 && results.length > 0) {
      throw results[0].reason;
    }
    return movies;
  }

  async searchMovies(query, page = 1, { signal } = {}) {
    const data = await this.#request({ s: query, type: 'movie', page }, signal);
    return {
      movies: data.Search.map((item) => new Movie(item)),
      total: Number(data.totalResults),
    };
  }
}
