import { createElement } from '../utils/dom.js';
import { createPoster } from './poster.js';

/** Ligne "terme / définition" de la fiche technique. */
function createInfo(term, ...content) {
  return [createElement('dt', { text: term }), createElement('dd', {}, content)];
}

function createTagList(items, className) {
  return createElement(
    'ul',
    { className },
    items.map((item) => createElement('li', { text: item })),
  );
}

function createRatings(ratings) {
  if (ratings.length === 0) {
    return createElement('p', { className: 'muted', text: 'Aucune note disponible.' });
  }
  return createElement(
    'ul',
    { className: 'ratings' },
    ratings.map(({ source, value }) =>
      createElement('li', { className: 'ratings__item' }, [
        createElement('span', { className: 'ratings__value', text: value }),
        createElement('span', { className: 'ratings__source', text: source }),
      ]),
    ),
  );
}

/**
 * Fiche complète d'un film pour movie.html.
 * @param {import('../models/Movie.js').Movie} movie
 * @returns {HTMLElement}
 */
export function createMovieDetails(movie) {
  const subtitle = [movie.year, movie.runtime].filter(Boolean).join(' · ');

  const facts = createElement('dl', { className: 'facts' }, [
    ...createInfo(
      'Genre',
      movie.genres.length ? createTagList(movie.genres, 'tags') : 'Non renseigné',
    ),
    ...createInfo('Réalisation', movie.director ?? 'Non renseignée'),
    ...createInfo(
      'Acteurs',
      movie.actors.length ? createTagList(movie.actors, 'actors') : 'Non renseignés',
    ),
    ...createInfo('Sortie en DVD', movie.dvdDate ?? 'Non communiquée'),
  ]);

  return createElement('article', { className: 'movie-details' }, [
    createElement('div', { className: 'movie-details__poster' }, [
      createPoster(movie, { lazy: false }),
    ]),
    createElement('div', { className: 'movie-details__content' }, [
      createElement('h1', { className: 'movie-details__title', text: movie.title }),
      subtitle ? createElement('p', { className: 'movie-details__subtitle', text: subtitle }) : null,
      createElement('h2', { className: 'movie-details__heading', text: 'Résumé' }),
      createElement('p', {
        className: 'movie-details__plot',
        text: movie.plot ?? 'Aucun résumé disponible pour ce film.',
      }),
      createElement('h2', { className: 'movie-details__heading', text: 'Notes' }),
      createRatings(movie.ratings),
      createElement('h2', { className: 'movie-details__heading', text: 'Informations' }),
      facts,
    ]),
  ]);
}
