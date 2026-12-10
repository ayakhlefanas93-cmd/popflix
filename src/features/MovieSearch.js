export class MovieSearch {
  static RESULTS_PER_PAGE = 10;

  #client;
  #query = '';
  #page = 0;
  #total = 0;
  #seenIds = new Set();
  #controller = null;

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

  async search(query) {
    this.cancel();
    this.#controller = new AbortController();
    this.#query = query;
    return this.#fetchPage(1);
  }

  async loadMore() {
    return this.#fetchPage(this.#page + 1);
  }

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

    const newMovies = movies.filter((movie) => !this.#seenIds.has(movie.id));
    newMovies.forEach((movie) => this.#seenIds.add(movie.id));
    return newMovies;
  }
}

export function isAbortError(error) {
  return error?.name === 'AbortError';
}
