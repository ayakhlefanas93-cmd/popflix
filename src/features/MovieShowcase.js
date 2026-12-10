import { createMovieCard } from '../components/movieCard.js';
import { setButtonLoading } from '../components/loadMoreButton.js';
import { StatusMessage } from '../components/StatusMessage.js';

export class MovieShowcase {
  #client;
  #ids;
  #pageSize;
  #list;
  #button;
  #status;
  #nextIndex = 0;

  constructor({ client, ids, pageSize, list, button, status }) {
    this.#client = client;
    this.#ids = ids;
    this.#pageSize = pageSize;
    this.#list = list;
    this.#button = button;
    this.#status = new StatusMessage(status);

    this.#button.addEventListener('click', () => this.loadNext());
  }

  async loadNext() {
    const ids = this.#ids.slice(this.#nextIndex, this.#nextIndex + this.#pageSize);
    if (ids.length === 0) return;

    setButtonLoading(this.#button, true);
    this.#list.setAttribute('aria-busy', 'true');
    this.#status.loading('Chargement des films…');

    try {
      const movies = await this.#client.getMoviesByIds(ids);
      const cards = movies.map((movie) => createMovieCard(movie, { showPlot: true }));
      this.#list.append(...cards);
      this.#status.clear();

      if (this.#nextIndex > 0) cards[0]?.querySelector('a')?.focus();
      this.#nextIndex += ids.length;
    } catch (error) {
      this.#status.error(error.message);
    } finally {
      this.#list.setAttribute('aria-busy', 'false');
      setButtonLoading(this.#button, false);

      this.#button.hidden = this.#nextIndex >= this.#ids.length;
    }
  }
}
