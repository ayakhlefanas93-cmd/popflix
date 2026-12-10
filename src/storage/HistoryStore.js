import { HISTORY_MAX_ITEMS } from '../config.js';

const STORAGE_KEY = 'popflix:history';

export class HistoryStore {
  #storage;
  #maxItems;

  constructor(storage = window.localStorage, maxItems = HISTORY_MAX_ITEMS) {
    this.#storage = storage;
    this.#maxItems = maxItems;
  }

  getAll() {
    try {
      const entries = JSON.parse(this.#storage.getItem(STORAGE_KEY));
      return Array.isArray(entries) ? entries : [];
    } catch {
      return [];
    }
  }

  add(movie) {
    const entry = { ...movie.toHistoryEntry(), viewedAt: Date.now() };
    const entries = [entry, ...this.getAll().filter((item) => item.id !== entry.id)];
    this.#save(entries.slice(0, this.#maxItems));
  }

  clear() {
    this.#storage.removeItem(STORAGE_KEY);
  }

  #save(entries) {
    try {
      this.#storage.setItem(STORAGE_KEY, JSON.stringify(entries));
    } catch {
    }
  }
}
