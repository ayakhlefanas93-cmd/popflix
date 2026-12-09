/**
 * Zone de message (chargement, erreur, information) annoncée
 * aux lecteurs d'écran grâce à aria-live.
 */
export class StatusMessage {
  #element;

  /** @param {HTMLElement} element doit avoir role="status" ou aria-live */
  constructor(element) {
    this.#element = element;
  }

  #show(text, type) {
    this.#element.textContent = text;
    this.#element.dataset.type = type;
    this.#element.hidden = false;
  }

  loading(text = 'Chargement…') {
    this.#show(text, 'loading');
  }

  info(text) {
    this.#show(text, 'info');
  }

  error(text) {
    this.#show(text, 'error');
  }

  clear() {
    this.#element.textContent = '';
    this.#element.hidden = true;
    delete this.#element.dataset.type;
  }
}
