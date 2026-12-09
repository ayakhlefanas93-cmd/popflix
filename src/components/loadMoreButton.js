/**
 * Gère l'état d'un bouton "Charger plus" (texte, désactivation, aria-busy).
 * @param {HTMLButtonElement} button
 * @param {boolean} isLoading
 */
export function setButtonLoading(button, isLoading) {
  if (!button.dataset.label) button.dataset.label = button.textContent;

  button.disabled = isLoading;
  button.setAttribute('aria-busy', String(isLoading));
  button.textContent = isLoading ? 'Chargement…' : button.dataset.label;
}
