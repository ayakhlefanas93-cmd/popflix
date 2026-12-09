/**
 * Gère l'état d'une recherche de films : requête en cours, pagination,
 * dédoublonnage et annulation des requêtes devenues inutiles.
 * Cette classe ne touche pas au DOM : c'est le rôle de la page.
 */
export class MovieSearch {
  static RESULTS_PER_PAGE = 10; // imposé par OMDb

  #client;
  #query = '';
  #page = 0;
  #total = 0;
  #seenIds = new Set();
  #controller = null;

  /** @param {import('../api/OmdbClient.js').OmdbClient} client */
  constructor(client) {
    this.#client = client;
  }

  get query() {
    return this.#query;
  }

  get total() {
    return this.#total;
  }

  get hasMore() {
    return this.#page * MovieSearch.RESULTS_PER_PAGE < this.#total;
  }

  /**
   * Lance une nouvelle recherche (annule la précédente si elle est en cours).
   * @param {string} query
   */
  async search(query) {
    this.cancel();
    this.#controller = new AbortController();
    this.#query = query;
    return this.#fetchPage(1);
  }

  /** Charge la page de résultats suivante. */
  async loadMore() {
    return this.#fetchPage(this.#page + 1);
  }

  /** Annule la requête en cours et remet l'état à zéro. */
  cancel() {
    this.#controller?.abort();
    this.#controller = null;
    this.#query = '';
    this.#page = 0;
    this.#total = 0;
    this.#seenIds.clear();
  }

  async #fetchPage(page) {
    const { signal } = this.#controller;
    const { movies, total } = await this.#client.searchMovies(this.#query, page, { signal });
    signal.throwIfAborted();

    this.#page = page;
    this.#total = total;

    // OMDb renvoie parfois le même film sur deux pages : on filtre les doublons
    const newMovies = movies.filter((movie) => !this.#seenIds.has(movie.id));
    newMovies.forEach((movie) => this.#seenIds.add(movie.id));
    return newMovies;
  }
}

/** Vrai si l'erreur vient d'une requête volontairement annulée. */
export function isAbortError(error) {
  return error?.name === 'AbortError';
}
