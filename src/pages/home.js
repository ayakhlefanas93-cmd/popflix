import { OmdbClient } from '../api/OmdbClient.js';
import { CHRISTMAS_MOVIE_IDS, HOME_PAGE_SIZE, POPULAR_MOVIE_IDS } from '../config.js';
import { MovieShowcase } from '../features/MovieShowcase.js';
import { renderHistory } from '../components/historyList.js';
import { HistoryStore } from '../storage/HistoryStore.js';
import { initChristmasTheme } from '../theme/christmas.js';

initChristmasTheme();

const client = new OmdbClient();

// ----- Films populaires : les 5 premiers, puis 5 de plus à chaque clic -----

const popularShowcase = new MovieShowcase({
  client,
  ids: POPULAR_MOVIE_IDS,
  pageSize: HOME_PAGE_SIZE,
  list: document.querySelector('#popular-list'),
  button: document.querySelector('#popular-more'),
  status: document.querySelector('#popular-status'),
});

// ----- Films de Noël : même fonctionnement, autre sélection -----

const christmasShowcase = new MovieShowcase({
  client,
  ids: CHRISTMAS_MOVIE_IDS,
  pageSize: HOME_PAGE_SIZE,
  list: document.querySelector('#christmas-list'),
  button: document.querySelector('#christmas-more'),
  status: document.querySelector('#christmas-status'),
});

popularShowcase.loadNext();
christmasShowcase.loadNext();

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
