import { formatFrenchDate } from '../utils/date.js';
import { splitList, truncate } from '../utils/text.js';

const SHORT_PLOT_LENGTH = 120;

function clean(value) {
  return value && value !== 'N/A' ? value : null;
}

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

  get detailsUrl() {
    return `movie.html?id=${encodeURIComponent(this.id)}`;
  }

  get shortPlot() {
    return truncate(this.plot, SHORT_PLOT_LENGTH);
  }

  toHistoryEntry() {
    return {
      id: this.id,
      title: this.title,
      year: this.year,
      poster: this.poster,
    };
  }
}
