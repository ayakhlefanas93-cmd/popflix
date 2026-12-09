import { createElement } from '../utils/dom.js';

export const PLACEHOLDER_POSTER = '/poster-placeholder.svg';

/**
 * Crée l'affiche d'un film, avec une image de remplacement
 * si OMDb n'en fournit pas ou si l'image ne charge pas.
 * @param {{ title: string, poster: string | null }} movie
 * @param {{ lazy?: boolean, className?: string }} [options]
 */
export function createPoster(movie, { lazy = true, className = 'poster' } = {}) {
  const image = createElement('img', {
    className,
    src: movie.poster ?? PLACEHOLDER_POSTER,
    alt: `Affiche du film ${movie.title}`,
    loading: lazy ? 'lazy' : null,
    width: 300,
    height: 450,
  });

  image.addEventListener(
    'error',
    () => {
      image.src = PLACEHOLDER_POSTER;
    },
    { once: true },
  );
  return image;
}
