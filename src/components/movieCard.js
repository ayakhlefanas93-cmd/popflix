import { createElement } from '../utils/dom.js';
import { createPoster } from './poster.js';

export function createMovieCard(movie, { showPlot = false } = {}) {
  const plot =
    showPlot && movie.shortPlot
      ? createElement('p', { className: 'movie-card__plot', text: movie.shortPlot })
      : null;

  const link = createElement('a', {
    className: 'movie-card__link',
    href: movie.detailsUrl,
    text: 'En savoir plus',
    'aria-label': `En savoir plus sur ${movie.title}`,
  });

  const article = createElement('article', { className: 'movie-card' }, [
    createElement('div', { className: 'movie-card__poster' }, [createPoster(movie)]),
    createElement('div', { className: 'movie-card__body' }, [
      createElement('h3', { className: 'movie-card__title', text: movie.title }),
      movie.year ? createElement('p', { className: 'movie-card__year', text: movie.year }) : null,
      plot,
      link,
    ]),
  ]);

  return createElement('li', {}, [article]);
}
