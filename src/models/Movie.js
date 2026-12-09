import { formatFrenchDate } from '../utils/date.js';
import { splitList, truncate } from '../utils/text.js';

const SHORT_PLOT_LENGTH = 120;

/** OMDb renvoie "N/A" quand une donnée n'existe pas : on la remplace par null. */
function clean(value) {
  return value && value !== 'N/A' ? value : null;
}

/**
 * Représente un film, à partir de la réponse brute de l'API OMDb.
 * Le reste de l'application ne manipule que cette classe,
 * jamais directement le JSON d'OMDb.
 */
export class Movie {
  constructor(data) {
    this.id = data.imdbID;
    this.title = data.Title;
    this.year = clean(data.Year);
    this.poster = clean(data.Poster);
    this.plot = clean(data.Plot);
    this.runtime = clean(data.Runtime);
    this.director = clean(data.Director);
    this.genres = splitList(clean(data.Genre));
    this.actors = splitList(clean(data.Actors));
    this.ratings = (data.Ratings ?? []).map(({ Source, Value }) => ({
      source: Source,
      value: Value,
    }));
    this.dvdDate = formatFrenchDate(clean(data.DVD));
  }

  /** Lien vers la page de détails du film. */
  get detailsUrl() {
    return `movie.html?id=${encodeURIComponent(this.id)}`;
  }

  /** Petit résumé pour les cartes de la page d'accueil. */
  get shortPlot() {
    return truncate(this.plot, SHORT_PLOT_LENGTH);
  }

  /** Données minimales à sauvegarder dans l'historique (localStorage). */
  toHistoryEntry() {
    return {
      id: this.id,
      title: this.title,
      year: this.year,
      poster: this.poster,
    };
  }
}
