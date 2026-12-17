const folder = document.querySelector('.gf-root');
const sheets = folder.querySelector('.gf-files');
const controls = folder.querySelectorAll('[aria-controls="wallet-sections"]');

if (['#fieldwork', '#selected', '#home-event', '#selected-title'].includes(location.hash)) {
  location.replace(document.querySelector('.overview-link').href + location.hash);
}

let guideOpenedFolder = false;
function setOpen(open, preview = false) {
  guideOpenedFolder = preview;
  folder.toggleAttribute('data-open', open);
  sheets.inert = !open;
  for (const button of controls) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' portfolio sections');
  }
}

function resizeFolder() {
  folder.style.setProperty('--folder-scale', folder.clientWidth / 340);
}
folder.setAttribute('data-enhanced', '');
resizeFolder();
new ResizeObserver(resizeFolder).observe(folder);
setOpen(false);
for (const button of controls) {
  button.addEventListener('click', event => {
    const opening = !folder.hasAttribute('data-open');
    setOpen(opening);
    if (opening && event.detail === 0) sheets.querySelector('a').focus();
  });
}
document.addEventListener('pointerdown', event => {
  if (folder.hasAttribute('data-open') && !folder.contains(event.target)) setOpen(false);
});
folder.addEventListener('keydown', event => {
  if (event.key === 'Escape' && folder.hasAttribute('data-open')) {
    setOpen(false);
    controls[0].focus();
  }
});
folder.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  const rect = folder.getBoundingClientRect();
  folder.style.setProperty('--gf-px', (event.clientX - rect.left) * 2 / rect.width - 1);
  folder.style.setProperty('--gf-py', (event.clientY - rect.top) * 2 / rect.height - 1);
});
folder.addEventListener('pointerleave', () => {
  folder.style.removeProperty('--gf-px');
  folder.style.removeProperty('--gf-py');
});

async function showWalletGuide() {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches || document.body.classList.contains('motion-off') || document.hidden) return;
  try {
    const guideSessionKey = 'portfolio-guide-shown';
    if (sessionStorage.getItem(guideSessionKey)) return;
    sessionStorage.setItem(guideSessionKey, '1');
  } catch {
    // Keep the guide available when browser settings block session storage.
  }
  const guide = document.createElement('div');
  guide.className = 'wallet-guide';
  guide.setAttribute('aria-hidden', 'true');
  const pointer = new Image();
  pointer.src = './media/guide-pointer.png';
  pointer.alt = '';
  const bubble = document.createElement('span');
  guide.append(pointer, bubble);
  const shade = document.createElement('div');
  shade.className = 'guide-shade';
  shade.setAttribute('aria-hidden', 'true');
  document.body.append(shade, guide);
  let highlighted = null;
  let visitedFolder = false;
  function endFolderPreview() {
    if (guideOpenedFolder && !sheets.contains(document.activeElement)) setOpen(false);
    guideOpenedFolder = false;
  }
  function highlight(element) {
    if (element !== highlighted) {
      highlighted?.classList.remove('guide-highlight');
      highlighted = element;
      highlighted?.classList.add('guide-highlight');
      shade.classList.toggle('visible', Boolean(element));
    }
    if (!element) return;
    const r = element.getBoundingClientRect();
    shade.style.backgroundImage = 'radial-gradient(ellipse ' + (r.width * .68 + 58) + 'px ' +
      (r.height * .68 + 48) + 'px at ' + (r.left + r.width / 2) + 'px ' +
      (r.top + r.height / 2) + 'px, transparent 36%, rgb(0 0 0 / 2%) 51%, rgb(0 0 0 / 10%) 69%, rgb(0 0 0 / 18%) 86%, rgb(0 0 0 / 20%) 100%)';
  }

  let x = innerWidth / 2, y = innerHeight / 2, target, frame, previous = performance.now();
  const events = new AbortController();
  function stop() {
    endFolderPreview();
    events.abort();
    cancelAnimationFrame(frame);
    highlight(null);
    shade.remove();
    guide.remove();
  }
  window.addEventListener('pagehide', stop, {once:true, signal:events.signal});
  motion.addEventListener('change', stop, {signal:events.signal});
  document.addEventListener('visibilitychange', stop, {signal:events.signal});
  const clamp = (v, min, max) => Math.max(min, Math.min(max,v));
  function draw(now) {
    if (document.body.classList.contains('motion-off')) return stop();
    const rect = target?.getBoundingClientRect();
    const toX = rect ? rect.left + rect.width * .5 : innerWidth / 2;
    const toY = rect ? rect.top + rect.height * .5 : innerHeight / 2;
    const gain = 1 - Math.exp(-Math.max(0,now - previous) / 155);
    previous = now;
    x += (toX-x)*gain;
    y += (toY-y)*gain;
    const arrived = rect && Math.hypot(x-toX, y-toY) < 18;
    const pointingAtFolder = target && folder.contains(target);
    if (arrived && pointingAtFolder && !visitedFolder) {
      visitedFolder = true;
      if (!folder.hasAttribute('data-open')) setOpen(true, true);
    }
    highlight(pointingAtFolder && visitedFolder ? folder : arrived ? target : null);
    guide.style.transform = 'translate3d('+x+'px,'+y+'px,0)';
    bubble.style.left = (clamp(x+14,10,innerWidth-bubble.offsetWidth-10)-x)+'px';
    bubble.style.top = y+28+bubble.offsetHeight < innerHeight-8 ? '25px' : (-bubble.offsetHeight-8)+'px';
    frame = requestAnimationFrame(draw);
  }
  draw(previous);
  const wait = ms => new Promise(resolve => setTimeout(resolve,ms));
  const steps = [
    ['Hello',null,1200],
    ['If you want to learn more about me',null,2200],
    ['click here!','.gf-hit',1700],
    ['but if you want to be general','.gf-hit',1950],
    ['click here!','.overview-link',1700],
    ['oh and i left my phone here for you to use!',null,2700],
    ['just open this up if you want:)','.menu-toggle',2350],
    ['chichamoo chichame!','.menu-toggle',1700],
  ];
  for (const [message, selector, duration] of steps) {
    if (events.signal.aborted) return;
    bubble.style.opacity = '0';
    await wait(230);
    if (events.signal.aborted) return;
    const next = selector ? document.querySelector(selector) : null;
    if (selector && !next?.getClientRects().length) continue;
    if (next !== target) {
      endFolderPreview();
      target = next;
      const rect = target?.getBoundingClientRect();
      if (rect && (rect.top < 0 || rect.bottom > innerHeight)) target.scrollIntoView({block:'center',behavior:'smooth'});
      if (rect && rect.top < 0 && selector === '.menu-toggle') window.scrollTo({top:0,behavior:'smooth'});
      await wait(selector || message !== 'Hello' ? 650 : 0);
    }
    if (events.signal.aborted) return;
    bubble.textContent = message;
    bubble.style.opacity = '1';
    await wait(duration);
  }
  guide.style.opacity = '0';
  target = null;
  await wait(420);
  stop();
}

// Reveal each passage once, then restore its original text and typography.
function revealHomeText() {
  if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.remove('home-reveal-pending');
      if (document.body.classList.contains('motion-off')) continue;
      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (node.data.trim() && !node.parentElement.closest('svg,[aria-hidden="true"]')) nodes.push(node);
      }
      const count = nodes.reduce((sum, node) => sum + node.length, 0);
      const stagger = Math.min(38, 620 / count);
      let index = 0;
      for (const node of nodes) {
        const run = document.createElement('span');
        run.className = 'home-run';
        for (const part of node.data.split(/(\s+)/u)) {
          if (!part.trim()) { run.append(part); continue; }
          const word = document.createElement('span');
          word.className = 'home-word';
          for (const letter of part) {
            const glyph = document.createElement('span');
            glyph.className = 'home-letter';
            glyph.style.setProperty('--focus-delay', index++ * stagger + 'ms');
            glyph.textContent = letter;
            word.append(glyph);
          }
          run.append(word);
        }
        node.replaceWith(run);
        setTimeout(() => run.replaceWith(node), 1280);
      }
    }
  });
  document.querySelectorAll('#wallet-title, .profile-bio').forEach(text => {
    if (window.introComplete) text.classList.add('home-reveal-pending');
    observer.observe(text);
  });
}

function rollHomeStat(value, delay) {
  const total = value.textContent.trim();
  if (!value.animate || document.body.classList.contains('motion-off') ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  if (!/^\d[\d,]*$/.test(total)) return false;

  const display = document.createElement('span');
  display.className = 'home-stat-roll';
  const finalValue = document.createElement('span');
  finalValue.className = 'home-stat-final';
  finalValue.textContent = total;
  const wheels = document.createElement('span');
  wheels.className = 'home-stat-wheels';
  wheels.setAttribute('aria-hidden', 'true');
  const tracks = [];

  for (const [index, character] of Array.from(total).entries()) {
    if (character === ',') {
      wheels.append(character);
      continue;
    }

    const wheel = document.createElement('span');
    wheel.className = 'home-stat-wheel';
    const track = document.createElement('span');
    const steps = Number(character) + (index && character === '0' ? 10 : 0);
    for (let step = 0; step <= steps + 1; step++) {
      const digit = document.createElement('span');
      digit.textContent = step % 10;
      track.append(digit);
    }
    wheel.append(track);
    wheels.append(wheel);
    if (steps) tracks.push({track, steps});
  }
  if (!tracks.length) return true;

  display.append(finalValue, wheels);
  value.replaceChildren(display);
  const animations = tracks.map(({track, steps}, index) => {
    const stepHeight = 100 / (steps + 2);
    return track.animate([
      {transform:'translateY(0)', easing:'cubic-bezier(.18,.8,.29,1)'},
      {transform:`translateY(-${(steps + .09) * stepHeight}%)`, offset:.84, easing:'ease-out'},
      {transform:`translateY(-${steps * stepHeight}%)`},
    ], {duration:780 + index * 32, delay, fill:'both'});
  });
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    if (display.parentNode === value) display.replaceWith(total);
  });
  return true;
}

function revealHomePortraitAndStats() {
  const stats = document.querySelector('.home-stats');
  const portrait = document.querySelector('.wallet-page .desk-portrait');
  if (!stats || !portrait || !window.IntersectionObserver ||
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.body.classList.contains('motion-off')) return;

  function revealValue(value, delay) {
    value.classList.remove('home-reveal-pending');
    if (rollHomeStat(value, delay)) return;
    // The site visits count can arrive after its slot enters the viewport.
    const waitForCount = new MutationObserver(() => {
      waitForCount.disconnect();
      if (!rollHomeStat(value, 0)) waitForCount.observe(value, {childList:true, characterData:true, subtree:true});
    });
    waitForCount.observe(value, {childList:true, characterData:true, subtree:true});
  }

  const mobile = matchMedia('(max-width: 760px)');
  const values = [...stats.querySelectorAll('dd')];
  if (window.introComplete) values.forEach(value => value.classList.add('home-reveal-pending'));
  const statObserver = new IntersectionObserver(entries => {
    let visibleIndex = 0;
    for (const {target, intersectionRatio} of entries) {
      if (intersectionRatio < .25) continue;
      statObserver.unobserve(target);
      if (target === stats) values.forEach(value => revealValue(value, 0));
      else revealValue(target, visibleIndex++ * 160);
    }
  }, {threshold:.25});
  if (mobile.matches) values.forEach(value => statObserver.observe(value));
  else statObserver.observe(stats);

  portrait.classList.add('home-portrait-pending');
  const portraitObserver = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio < .2) return;
    portraitObserver.disconnect();
    portrait.classList.replace('home-portrait-pending', 'home-portrait-enter');
  }, {threshold:.2});
  portrait.decode().catch(() => {}).then(() => portraitObserver.observe(portrait));
}
Promise.resolve(window.introComplete).then(() => {
  revealHomeText();
  revealHomePortraitAndStats();
  showWalletGuide();
});
