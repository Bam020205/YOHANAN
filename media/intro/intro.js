(() => {
  'use strict';
  const intro = document.querySelector('#name-intro');
  if (!intro) return;
  const title = intro.querySelector('#intro-word');
  const canvas = intro.querySelector('canvas');
  const motion = intro.querySelector('.intro-motion');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const forcedColors = matchMedia('(forced-colors: active)');
  const motionOff = () => reduced.matches || forcedColors.matches || document.body.classList.contains('motion-off');
  if (motionOff()) return;
  const context = canvas.getContext('2d');
  if (!context) return;

  const duration = 1080;
  const clamp = value => Math.min(1, Math.max(0, value));
  const ease = value => value * value * (3 - 2 * value);
  const ink = document.createElement('canvas');
  const inkContext = ink.getContext('2d', {willReadFrequently: true});
  if (!inkContext) return;
  let grains, letters, width, height;
  let frame = 0, last, elapsed = 0;
  let paused = false, wakeUntil = 0;
  let brush;

  function sampleLetters(word, left, top, count) {
    ink.width = Math.ceil(word.width);
    ink.height = Math.ceil(word.height);
    const style = getComputedStyle(title);
    inkContext.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    inkContext.textBaseline = 'middle';
    let offset = 0;
    for (const character of title.textContent) {
      inkContext.fillText(character, offset, ink.height / 2);
      offset += inkContext.measureText(character).width + (parseFloat(style.letterSpacing) || 0);
    }
    const pixels = inkContext.getImageData(0, 0, ink.width, ink.height).data;
    const points = [];
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] > 150) points.push((i - 3) / 4);
    }
    if (!points.length) return [];
    return Array.from({length: count}, () => {
      const point = points[Math.floor(Math.random() * points.length)];
      const x = point % ink.width + Math.random();
      return {
        x: left + x,
        y: top + Math.floor(point / ink.width) + Math.random(),
        depth: 1 - Math.abs(2 * x / ink.width - 1),
        size: .65 + Math.random() * 1.6,
        opacity: .31 + Math.random() * .57,
        dx: 0, dy: 0, vx: 0, vy: 0
      };
    });
  }

  function resize() {
    const surface = canvas.getBoundingClientRect();
    const word = title.getBoundingClientRect();
    if (!surface.width || !surface.height || !word.width) return;
    width = surface.width;
    height = surface.height;
    const compact = width < 660;
    const dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.fillStyle = '#161616';
    const left = word.left - surface.left;
    const middleY = word.top - surface.top + word.height / 2;
    letters = sampleLetters(word, left, word.top - surface.top, compact ? 2600 : 6900);
    grains = Array.from({length: compact ? 64 : 144}, (_, index) => {
      const fromLeft = index % 2 === 0;
      const depth = Math.random();
      return {
        startX: fromLeft ? left - 16 : left + word.width + 16,
        endX: left + word.width * (fromLeft ? depth / 2 : 1 - depth / 2),
        endY: middleY + (Math.random() - .5) * word.height * .64,
        curve: (Math.random() - .5) * word.height * .65,
        delay: depth * 350 + Math.random() * 100,
        size: .7 + Math.random() * 1.4,
        opacity: .18 + Math.random() * .46
      };
    });
    draw();
  }

  function draw() {
    if (!grains) return;
    const reveal = ease(clamp((elapsed - 100) / 920));
    context.clearRect(0, 0, width, height);
    const forming = elapsed < duration;
    for (const grain of letters) {
      const opacity = forming ? clamp((reveal * 1.24 - grain.depth) / .19) : 1;
      if (!opacity) continue;
      context.globalAlpha = grain.opacity * opacity;
      context.fillRect(grain.x + grain.dx, grain.y + grain.dy, grain.size, grain.size);
    }
    if (!forming) return;
    for (const grain of grains) {
      const progress = clamp((elapsed - grain.delay) / 590);
      if (progress === 0 || progress === 1) continue;
      const position = ease(progress);
      const x = grain.startX + (grain.endX - grain.startX) * position;
      const y = grain.endY + grain.curve * (1 - position);
      context.globalAlpha = grain.opacity * ease(clamp(progress * 5)) * ease(clamp((1 - progress) * 3));
      context.fillRect(x, y, grain.size, grain.size);
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    last = undefined;
  }

  function resetInteraction() {
    stop();
    brush = undefined;
    wakeUntil = 0;
    for (const grain of letters || []) grain.dx = grain.dy = grain.vx = grain.vy = 0;
  }

  function moveLetters() {
    for (const grain of letters) {
      if (brush) {
        const dx = grain.x - brush.x;
        const dy = grain.y - brush.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < 28) {
          const push = (1 - distance / 28) * 19;
          grain.vx += dx / distance * push * .3;
          grain.vy += dy / distance * push * .3;
        }
      }
      grain.vx = (grain.vx - grain.dx * .075) * .74;
      grain.vy = (grain.vy - grain.dy * .075) * .74;
      grain.dx += grain.vx;
      grain.dy += grain.vy;
    }
    brush = undefined;
  }

  function tick(now) {
    frame = 0;
    elapsed += last === undefined ? 0 : now - last;
    last = now;
    if (wakeUntil > now) moveLetters();
    else if (elapsed >= duration) resetInteraction();
    draw();
    syncVisibility();
  }

  function syncVisibility() {
    if (document.hidden || paused || motionOff()) stop();
    else if (!frame && (elapsed < duration || wakeUntil)) frame = requestAnimationFrame(tick);
  }

  function syncPreferences() {
    if (motionOff()) {
      elapsed = duration;
      resetInteraction();
      draw();
    }
    motion.hidden = motionOff();
    syncVisibility();
  }

  const observer = new ResizeObserver(resize);
  const preferences = new MutationObserver(syncPreferences);
  observer.observe(intro);
  preferences.observe(document.body, {attributes: true, attributeFilter: ['class']});
  reduced.addEventListener('change', syncPreferences);
  forcedColors.addEventListener('change', syncPreferences);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', syncVisibility);
  motion.addEventListener('click', () => {
    paused = !paused;
    motion.setAttribute('aria-label', paused ? 'Resume particles' : 'Pause particles');
    syncVisibility();
  });
  function disturb(event) {
    if (paused || motionOff() || elapsed < duration || motion.contains(event.target)) return;
    const bounds = canvas.getBoundingClientRect();
    brush = {x: event.clientX - bounds.left, y: event.clientY - bounds.top};
    wakeUntil = performance.now() + 650;
    syncVisibility();
  }
  intro.addEventListener('pointermove', disturb, {passive: true});
  intro.addEventListener('pointerdown', disturb, {passive: true});
  intro.classList.add('has-particles');
  motion.hidden = false;
  resize();
  syncVisibility();
})();
