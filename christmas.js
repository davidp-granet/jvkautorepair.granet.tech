/* Optional Christmas decoration. No dependencies or changes to site behavior. */
(() => {
  'use strict';

  const hero = document.querySelector('.marquee-image-hero[aria-label="JVK homepage banner"]');
  if (!hero || hero.querySelector('.christmas-greeting')) return;

  const greeting = document.createElement('div');
  greeting.className = 'christmas-greeting';

  const message = document.createElement('p');
  message.innerHTML = 'Merry Christmas from all of us at <span style="white-space: nowrap">JVK Auto</span>!';
  greeting.append(message);

  // const toggle = document.createElement('button');
  // toggle.type = 'button';
  // // toggle.className = 'christmas-snow-toggle';
  // toggle.textContent = 'Falling snow';
  // toggle.setAttribute('aria-pressed', 'false');
  // greeting.append(toggle);

  const snow = document.createElement('div');
  snow.className = 'christmas-snow';
  snow.setAttribute('aria-hidden', 'true');
  snow.hidden = true;
  hero.append(snow, greeting);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const smallScreen = window.matchMedia('(max-width: 640px)');
  let enabled = !reducedMotion.matches;
  let observer;

  function setDistance() {
    snow.style.setProperty('--snow-distance', (snow.clientHeight + 20) + 'px');
  }

  function populateSnow() {
    const flakes = document.createDocumentFragment();
    const count = smallScreen.matches ? 16 : 32;

    for (let i = 0; i < count; i++) {
      const flake = document.createElement('span');
      flake.className = 'christmas-snowflake';
      // Keep most snow near the outside of the artwork, away from the main text.
      const x = i % 2 === 0 ? Math.random() * 25 : 75 + Math.random() * 25;
      const duration = 9 + Math.random() * 9;
      flake.style.setProperty('--snow-x', x.toFixed(2) + '%');
      flake.style.setProperty('--snow-size', (2 + Math.random() * 4).toFixed(1) + 'px');
      flake.style.setProperty('--snow-duration', duration.toFixed(2) + 's');
      flake.style.setProperty('--snow-delay', (-Math.random() * duration).toFixed(2) + 's');
      flake.style.setProperty('--snow-drift', (Math.random() * 44 - 22).toFixed(1) + 'px');
      flakes.append(flake);
    }

    snow.replaceChildren(flakes);
    setDistance();
  }

  function render() {
    const active = enabled && !reducedMotion.matches;
    // toggle.hidden = reducedMotion.matches;
    // toggle.setAttribute('aria-pressed', String(active));
    snow.hidden = !active;
    if (active) {
      populateSnow();
      if (observer) observer.observe(hero);
    } else {
      snow.replaceChildren();
      if (observer) observer.disconnect();
    }
  }

  if ('ResizeObserver' in window) {
    observer = new ResizeObserver(setDistance);
  } else {
    window.addEventListener('resize', setDistance, { passive: true });
  }

  // toggle.addEventListener('click', () => {
  //   enabled = !enabled;
  //   render();
  // });

  function watchMedia(query, callback) {
    if (query.addEventListener) query.addEventListener('change', callback);
    else if (query.addListener) query.addListener(callback);
  }

  watchMedia(reducedMotion, () => {
    enabled = !reducedMotion.matches;
    render();
  });
  watchMedia(smallScreen, () => {
    if (!snow.hidden) populateSnow();
  });

  render();
})();
