import { createElement } from '../utils/dom.js';
import { createPoster } from './poster.js';

function createHistoryItem(entry) {
  const link = createElement('a', {
    className: 'history-item',
    href: `movie.html?id=${encodeURIComponent(entry.id)}`,
  }, [
    createPoster(entry, { className: 'history-item__poster' }),
    createElement('span', { className: 'history-item__title', text: entry.title }),
    entry.year ? createElement('span', { className: 'history-item__year', text: entry.year }) : null,
  ]);
  return createElement('li', {}, [link]);
}

export function renderHistory(list, entries) {
  list.replaceChildren(...entries.map(createHistoryItem));
}
