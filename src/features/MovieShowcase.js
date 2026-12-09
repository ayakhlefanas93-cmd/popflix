/**
 * Une vitrine de films (ex : "Films populaires", "Films de Noël") :
 * affiche une liste d'identifiants IMDb, quelques films à la fois,
 * avec un bouton "Charger plus".
 * La même classe sert pour les deux sections de l'accueil.
 */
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

  /**
   * @param {object} options
   * @param {import('../api/OmdbClient.js').OmdbClient} options.client
   * @param {string[]} options.ids identifiants IMDb à afficher
   * @param {number} options.pageSize nombre de films par chargement
   * @param {HTMLElement} options.list la liste <ul> qui reçoit les cartes
   * @param {HTMLButtonElement} options.button le bouton "Charger plus"
   * @param {HTMLElement} options.status la zone de message (role="status")
   */
  constructor({ client, ids, pageSize, list, button, status }) {
    this.#client = client;
    this.#ids = ids;
    this.#pageSize = pageSize;
    this.#list = list;
    this.#button = button;
    this.#status = new StatusMessage(status);

    this.#button.addEventListener('click', () => this.loadNext());
  }

  /** Charge les films suivants et les ajoute à la grille. */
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
      // Après un clic sur "Charger plus", le focus va sur le premier nouveau film
      if (this.#nextIndex > 0) cards[0]?.querySelector('a')?.focus();
      this.#nextIndex += ids.length;
    } catch (error) {
      this.#status.error(error.message);
    } finally {
      this.#list.setAttribute('aria-busy', 'false');
      setButtonLoading(this.#button, false);
      // Plus de films dans la sélection : on cache le bouton
      this.#button.hidden = this.#nextIndex >= this.#ids.length;
    }
  }
}
