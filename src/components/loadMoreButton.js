export function setButtonLoading(button, isLoading) {
  if (!button.dataset.label) button.dataset.label = button.textContent;

  button.disabled = isLoading;
  button.setAttribute('aria-busy', String(isLoading));
  button.textContent = isLoading ? 'Chargement…' : button.dataset.label;
}
