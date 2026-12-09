/**
 * Coupe un texte trop long sans couper un mot en deux.
 * @param {string | null} text
 * @param {number} maxLength
 * @returns {string | null}
 */
export function truncate(text, maxLength) {
  if (!text || text.length <= maxLength) return text;

  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 0 ? lastSpace : maxLength).trimEnd()}…`;
}

/**
 * Transforme "Action, Drame, Sci-Fi" en ["Action", "Drame", "Sci-Fi"].
 * @param {string | null} value
 * @returns {string[]}
 */
export function splitList(value) {
  if (!value) return [];
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}
