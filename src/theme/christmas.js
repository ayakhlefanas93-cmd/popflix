const FLAKE_COUNT = 40;
const BULB_COUNT = 24;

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

function random(min, max) {
  return Math.random() * (max - min) + min;
}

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
    flake.style.animationDelay = `-${random(0, 18)}s`;
    flake.style.setProperty('--drift', `${random(-3, 3)}rem`);
    snow.append(flake);
  }
  document.body.append(snow);
}

export function initChristmasTheme() {
  addGarland();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) addSnow();
}
