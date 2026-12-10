/**
 * Décorations de Noël communes à toutes les pages :
 * une guirlande lumineuse en haut de page et de la neige qui tombe.
 * Tout est décoratif : caché aux lecteurs d'écran (aria-hidden).
 */

const FLAKE_COUNT = 40; // peu de flocons = aucun ralentissement
const BULB_COUNT = 24;

/** Crée la guirlande : une rangée d'ampoules qui scintillent en CSS. */
function addGarland() {
  const garland = document.createElement('div');
  garland.className = 'garland';
  garland.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < BULB_COUNT; i++) {
    const bulb = document.createElement('span');
    bulb.className = 'garland__bulb';
    garland.append(bulb);
  }
  document.body.prepend(garland);
}

/** Nombre aléatoire entre min et max. */
function random(min, max) {
  return Math.random() * (max - min) + min;
}

/**
 * Crée la neige : chaque flocon est un petit rond animé en CSS.
 * Taille, position, vitesse et dérive sont tirées au hasard.
 */
function addSnow() {
  const snow = document.createElement('div');
  snow.className = 'snow';
  snow.setAttribute('aria-hidden', 'true');

  for (let i = 0; i < FLAKE_COUNT; i++) {
    const flake = document.createElement('span');
    const size = random(2, 6);
    flake.className = 'snow__flake';
    flake.style.width = `${size}px`;
    flake.style.height = `${size}px`;
    flake.style.left = `${random(0, 100)}%`;
    flake.style.opacity = random(0.3, 0.9).toFixed(2);
    flake.style.animationDuration = `${random(8, 18)}s`;
    flake.style.animationDelay = `-${random(0, 18)}s`; // négatif : déjà en train de tomber
    flake.style.setProperty('--drift', `${random(-3, 3)}rem`);
    snow.append(flake);
  }
  document.body.append(snow);
}

/** Met l'année en cours dans le pied de page (© 2026, 2027…). */
function updateFooterYear() {
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
}

/** Lance les décorations communes (à appeler une fois par page). */
export function initChristmasTheme() {
  updateFooterYear();
  addGarland();

  // Accessibilité : pas de neige si l'utilisateur a demandé moins d'animations
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) addSnow();
}
