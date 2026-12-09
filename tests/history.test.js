import { test } from 'node:test';
import assert from 'node:assert/strict';
import { HistoryStore } from '../src/storage/HistoryStore.js';
import { Movie } from '../src/models/Movie.js';

/** Faux localStorage en mémoire pour tester sans navigateur. */
class MemoryStorage {
  #data = new Map();
  getItem(key) {
    return this.#data.has(key) ? this.#data.get(key) : null;
  }
  setItem(key, value) {
    this.#data.set(key, String(value));
  }
  removeItem(key) {
    this.#data.delete(key);
  }
}

const movie = (id) => new Movie({ imdbID: id, Title: `Film ${id}` });

test("l'historique place le dernier film consulté en premier, sans doublon", () => {
  const store = new HistoryStore(new MemoryStorage(), 3);
  store.add(movie('tt1'));
  store.add(movie('tt2'));
  store.add(movie('tt1'));

  assert.deepEqual(
    store.getAll().map((entry) => entry.id),
    ['tt1', 'tt2'],
  );
});

test("l'historique est limité et peut être vidé", () => {
  const store = new HistoryStore(new MemoryStorage(), 2);
  ['tt1', 'tt2', 'tt3'].forEach((id) => store.add(movie(id)));
  assert.deepEqual(
    store.getAll().map((entry) => entry.id),
    ['tt3', 'tt2'],
  );

  store.clear();
  assert.deepEqual(store.getAll(), []);
});
