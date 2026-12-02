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
  let grains, width, height;
  let frame = 0, last, elapsed = 0;
  let paused = false, finished = false;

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
    title.style.setProperty('--intro-reveal', `${reveal * 58 - 8}%`);
    context.clearRect(0, 0, width, height);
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

  function finish() {
    stop();
    finished = true;
    observer.disconnect();
    preferences.disconnect();
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', syncVisibility);
    reduced.removeEventListener('change', syncPreferences);
    forcedColors.removeEventListener('change', syncPreferences);
    intro.classList.remove('forming');
    title.style.removeProperty('--intro-reveal');
    canvas.hidden = true;
    canvas.width = 0;
    canvas.height = 0;
    motion.hidden = true;
  }

  function tick(now) {
    elapsed += last === undefined ? 0 : now - last;
    last = now;
    if (elapsed >= duration) {
      finish();
      return;
    }
    draw();
    frame = requestAnimationFrame(tick);
  }

  function syncVisibility() {
    if (document.hidden || paused) stop();
    else if (!frame && !finished) frame = requestAnimationFrame(tick);
  }

  function syncPreferences() {
    if (motionOff()) finish();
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
  intro.classList.add('forming');
  motion.hidden = false;
  resize();
  syncVisibility();
})();
