export class StatusMessage {
  #element;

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
