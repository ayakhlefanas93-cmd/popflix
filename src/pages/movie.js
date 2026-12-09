import { OmdbClient } from '../api/OmdbClient.js';
import { createMovieDetails } from '../components/movieDetails.js';
import { StatusMessage } from '../components/StatusMessage.js';
import { HistoryStore } from '../storage/HistoryStore.js';
import { initChristmasTheme } from '../theme/christmas.js';

initChristmasTheme();

const IMDB_ID_PATTERN = /^tt\d{7,}$/;

const client = new OmdbClient();
const historyStore = new HistoryStore();
const container = document.querySelector('#movie-details');
const backLink = document.querySelector('#back-link');
const status = new StatusMessage(document.querySelector('#movie-status'));

/** Le lien "Retour" ramène à la page précédente du site (accueil ou recherche). */
function setupBackLink() {
  const referrer = document.referrer ? new URL(document.referrer) : null;
  if (referrer?.origin === window.location.origin) {
    backLink.href = referrer.href;
  }
}

async function showMovie() {
  const id = new URLSearchParams(window.location.search).get('id');

  if (!id || !IMDB_ID_PATTERN.test(id)) {
    status.error("Aucun film sélectionné. Retournez à l'accueil ou lancez une recherche.");
    container.setAttribute('aria-busy', 'false');
    return;
  }

  status.loading('Chargement du film…');
  try {
    const movie = await client.getMovieById(id, { plot: 'full' });
    document.title = `PopFlix - ${movie.title}`;
    container.replaceChildren(createMovieDetails(movie));
    historyStore.add(movie); // le film rejoint l'historique de l'utilisateur
    status.clear();
  } catch (error) {
    status.error(error.message);
  } finally {
    container.setAttribute('aria-busy', 'false');
  }
}

setupBackLink();
showMovie();
