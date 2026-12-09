/**
 * Petit utilitaire pour créer un élément du DOM en une ligne.
 * On utilise textContent (et jamais innerHTML) pour les données de l'API :
 * cela évite toute injection de HTML.
 *
 * @param {string} tag
 * @param {Record<string, any>} [attributes] attributs HTML (+ "text" et "className")
 * @param {(Node | string | null)[]} [children]
 * @returns {HTMLElement}
 */
export function createElement(tag, attributes = {}, children = []) {
  const element = document.createElement(tag);

  for (const [name, value] of Object.entries(attributes)) {
    if (value === null || value === undefined || value === false) continue;
    if (name === 'text') element.textContent = value;
    else if (name === 'className') element.className = value;
    else element.setAttribute(name, value === true ? '' : value);
  }

  for (const child of children) {
    if (child !== null && child !== undefined) element.append(child);
  }
  return element;
}
