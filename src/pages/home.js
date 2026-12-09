import { OmdbClient } from '../api/OmdbClient.js';
import { HOME_PAGE_SIZE, POPULAR_MOVIE_IDS } from '../config.js';
import { createMovieCard } from '../components/movieCard.js';
import { setButtonLoading } from '../components/loadMoreButton.js';
import { StatusMessage } from '../components/StatusMessage.js';
import { renderHistory } from '../components/historyList.js';
import { HistoryStore } from '../storage/HistoryStore.js';

const client = new OmdbClient();

const list = document.querySelector('#popular-list');
const loadMoreButton = document.querySelector('#popular-more');
const status = new StatusMessage(document.querySelector('#popular-status'));

let nextIndex = 0;

/** Charge les 5 films populaires suivants et les ajoute à la grille. */
async function loadNextMovies() {
  const ids = POPULAR_MOVIE_IDS.slice(nextIndex, nextIndex + HOME_PAGE_SIZE);
  if (ids.length === 0) return;

  setButtonLoading(loadMoreButton, true);
  list.setAttribute('aria-busy', 'true');
  status.loading('Chargement des films…');

  try {
    const movies = await client.getMoviesByIds(ids);
    const cards = movies.map((movie) => createMovieCard(movie, { showPlot: true }));
    list.append(...cards);
    status.clear();
    // Après un clic sur "Charger plus", le focus va sur le premier nouveau film
    if (nextIndex > 0) cards[0]?.querySelector('a')?.focus();
    nextIndex += ids.length;
  } catch (error) {
    status.error(error.message);
  } finally {
    list.setAttribute('aria-busy', 'false');
    setButtonLoading(loadMoreButton, false);
    // Plus de films dans la sélection : on cache le bouton
    loadMoreButton.hidden = nextIndex >= POPULAR_MOVIE_IDS.length;
  }
}

loadMoreButton.addEventListener('click', loadNextMovies);
loadNextMovies();

// ----- Historique des films consultés -----

const historyStore = new HistoryStore();
const historyList = document.querySelector('#history-list');
const historyEmpty = document.querySelector('#history-empty');
const historyClearButton = document.querySelector('#history-clear');

function showHistory() {
  const entries = historyStore.getAll();
  renderHistory(historyList, entries);
  historyEmpty.hidden = entries.length > 0;
  historyClearButton.hidden = entries.length === 0;
}

historyClearButton.addEventListener('click', () => {
  historyStore.clear();
  showHistory();
  historyEmpty.focus();
});

// La page peut être restaurée depuis le cache (bouton "Retour") : on rafraîchit
window.addEventListener('pageshow', showHistory);
