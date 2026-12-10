import { debounce } from 'lodash-es';
import { OmdbClient } from '../api/OmdbClient.js';
import { SEARCH_DEBOUNCE_MS, SEARCH_MIN_LENGTH } from '../config.js';
import { MovieSearch, isAbortError } from '../features/MovieSearch.js';
import { createMovieCard } from '../components/movieCard.js';
import { setButtonLoading } from '../components/loadMoreButton.js';
import { StatusMessage } from '../components/StatusMessage.js';
import { initChristmasTheme } from '../theme/christmas.js';

initChristmasTheme();

const movieSearch = new MovieSearch(new OmdbClient());

const form = document.querySelector('#search-form');
const input = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
const loadMoreButton = document.querySelector('#search-more');
const status = new StatusMessage(document.querySelector('#search-status'));

function pluralize(count, word) {
  return `${count} ${word}${count > 1 ? 's' : ''}`;
}

function showSummary() {
  status.info(`${pluralize(movieSearch.total, 'résultat')} pour « ${movieSearch.query} »`);
  loadMoreButton.hidden = !movieSearch.hasMore;
}

function resetResults() {
  results.replaceChildren();
  loadMoreButton.hidden = true;
}

function updateUrl(query) {
  const url = new URL(window.location.href);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  window.history.replaceState(null, '', url);
}

async function runSearch(rawQuery) {
  const query = rawQuery.trim();
  updateUrl(query);

  if (query.length < SEARCH_MIN_LENGTH) {
    movieSearch.cancel();
    resetResults();
    if (query.length === 0) status.clear();
    else status.info(`Saisissez au moins ${SEARCH_MIN_LENGTH} caractères.`);
    return;
  }

  status.loading(`Recherche de « ${query} »…`);
  results.setAttribute('aria-busy', 'true');

  try {
    const movies = await movieSearch.search(query);
    results.replaceChildren(...movies.map((movie) => createMovieCard(movie)));
    showSummary();
  } catch (error) {
    if (isAbortError(error)) return;
    resetResults();
    status.error(error.message);
  }
  results.setAttribute('aria-busy', 'false');
}

async function loadMoreResults() {
  setButtonLoading(loadMoreButton, true);
  results.setAttribute('aria-busy', 'true');

  try {
    const movies = await movieSearch.loadMore();
    const cards = movies.map((movie) => createMovieCard(movie));
    results.append(...cards);
    showSummary();

    cards[0]?.querySelector('a')?.focus();
  } catch (error) {
    if (!isAbortError(error)) status.error(error.message);
  } finally {
    results.setAttribute('aria-busy', 'false');
    setButtonLoading(loadMoreButton, false);
  }
}

const debouncedSearch = debounce(runSearch, SEARCH_DEBOUNCE_MS);

input.addEventListener('input', () => debouncedSearch(input.value));

form.addEventListener('submit', (event) => {
  event.preventDefault();
  debouncedSearch.cancel();
  runSearch(input.value);
});

loadMoreButton.addEventListener('click', loadMoreResults);

const initialQuery = new URLSearchParams(window.location.search).get('q');
if (initialQuery) {
  input.value = initialQuery;
  runSearch(initialQuery);
}
