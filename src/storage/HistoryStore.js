import { HISTORY_MAX_ITEMS } from '../config.js';

const STORAGE_KEY = 'cinevillage:history';

/**
 * Historique des films consultés, sauvegardé dans le localStorage
 * (il est donc conservé même après la fermeture du navigateur).
 */
export class HistoryStore {
  #storage;
  #maxItems;

  /**
   * @param {Storage} [storage] localStorage par défaut (remplaçable pour les tests)
   * @param {number} [maxItems]
   */
  constructor(storage = window.localStorage, maxItems = HISTORY_MAX_ITEMS) {
    this.#storage = storage;
    this.#maxItems = maxItems;
  }

  /** @returns {{ id: string, title: string, year: string | null, poster: string | null, viewedAt: number }[]} */
  getAll() {
    try {
      const entries = JSON.parse(this.#storage.getItem(STORAGE_KEY));
      return Array.isArray(entries) ? entries : [];
    } catch {
      return []; // donnée corrompue : on repart d'un historique vide
    }
  }

  /**
   * Ajoute un film en tête de l'historique (sans doublon).
   * @param {import('../models/Movie.js').Movie} movie
   */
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
      // stockage plein ou désactivé (navigation privée) : l'historique est optionnel
    }
  }
}
