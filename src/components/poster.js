import { createElement } from '../utils/dom.js';

export const PLACEHOLDER_POSTER = '/poster-placeholder.svg';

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
