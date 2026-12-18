const menu = document.querySelector('#menu');
const toggle = document.querySelector('.menu-toggle');

if (typeof menu.showModal === 'function') {
  const screen = menu.querySelector('.phone-screen');
  const lock = menu.querySelector('.phone-lock');
  const apps = menu.querySelector('.phone-apps');
  const home = menu.querySelector('.phone-home');
  const light = menu.querySelector('.flashlight');
  const camera = menu.querySelector('.camera');
  const memory = menu.querySelector('.phone-memory');
  const photo = memory.querySelector('img');
  const photos = ['Science project presentation','Group instant photo','Testing electronics','Working at a café','Camera research at a desk','Interview at an expo','Playing the drums','Handheld camera and microphone','Photo editing desk','Behind the drum kit','Portrait at the expo','Night drive','Coding on a laptop','Stage drum kit', photo.alt];
  let nextPhoto = 0;
  try { nextPhoto = Number(sessionStorage.getItem('phone-camera-next')) || 0; } catch {}
  if (!Number.isInteger(nextPhoto) || nextPhoto < 0 || nextPhoto >= photos.length) nextPhoto = 0;
  function preparePhoto() {
    const original = new URL(photo.dataset.src, document.baseURI);
    photo.src = nextPhoto === photos.length - 1 ? original : new URL('camera/' + (nextPhoto + 1) + '.jpg', original);
    photo.alt = photos[nextPhoto];
  }
  const flash = menu.querySelector('.phone-flash');
  const clock = menu.querySelector('.phone-time');
  const date = menu.querySelector('.phone-date');
  const timeFormat = new Intl.DateTimeFormat(undefined, {hour:'numeric',minute:'2-digit'});
  const dateFormat = new Intl.DateTimeFormat(undefined, {weekday:'short',month:'short',day:'numeric'});
  let clockTimer, photoTimer;
  let preview = null;
  function syncClock() {
    clearTimeout(clockTimer);
    if (!menu.open) return;
    const now = new Date();
    clock.textContent = timeFormat.formatToParts(now).filter(p => ['hour','minute','literal'].includes(p.type)).map(p => p.value).join('').trim();
    clock.dateTime = now.toISOString();
    clock.setAttribute('aria-label', timeFormat.format(now));
    date.textContent = dateFormat.format(now);
    clockTimer = setTimeout(syncClock, 60000 - now.getTime() % 60000);
  }
  function setTheme(dark) {
    screen.dataset.theme = dark ? 'dark' : 'light';
    light.setAttribute('aria-pressed', String(dark));
  }
  function showApps(open, focus = true) {
    screen.dataset.view = open ? 'apps' : 'lock';
    lock.hidden = open;
    apps.hidden = !open;
    home.querySelector('span').textContent = open ? 'Lock screen' : 'Open menu';
    if (focus) (open ? apps.querySelector('a') : home).focus({preventScroll:true});
  }
  function closePhone() {
    if (menu.open) menu.close();
  }
  toggle.hidden = false;
  document.documentElement.classList.add('has-menu');
  function trackPhoneInput(event) {
    if (event.type === 'keydown') delete menu.dataset.touch;
    else if (event.pointerType === 'touch') menu.dataset.touch = 'true';
    else delete menu.dataset.touch;
  }
  for (const control of [toggle, menu]) {
    control.addEventListener('pointerdown', trackPhoneInput, true);
    control.addEventListener('keydown', trackPhoneInput, true);
  }
  toggle.addEventListener('click', () => {
    hideCursor();
    let dark = false;
    try { dark = localStorage.getItem('portfolio-phone-theme') === 'dark'; } catch {}
    setTheme(dark);
    showApps(false, false);
    menu.showModal();
    preparePhoto();
    syncClock();
    toggle.setAttribute('aria-expanded','true');
  });
  light.addEventListener('click', () => {
    setTheme(screen.dataset.theme !== 'dark');
    try { localStorage.setItem('portfolio-phone-theme',screen.dataset.theme); } catch {}
  });
  const wallpaper = lock.querySelector('.phone-wallpaper');
  const clockFace = screen.querySelector('.phone-clock');
  const statusBar = screen.querySelector('.phone-status');
  const glyph = camera.querySelector('svg').cloneNode(true);
  glyph.classList.add('camera-morph-glyph');
  memory.append(glyph);

  function resetCamera(restoreFocus = true) {
    if (!preview) return;
    clearTimeout(photoTimer);
    for (const animation of preview.animations) animation.cancel();
    preview.flash?.cancel();
    preview = null;
    memory.hidden = true;
    if (menu.open) preparePhoto();
    lock.inert = home.inert = statusBar.inert = false;
    if (restoreFocus && menu.open) camera.focus({preventScroll:true});
  }

  async function dismissCamera() {
    const current = preview;
    if (!current || current.closing) return;
    current.closing = true;
    clearTimeout(photoTimer);
    current.flash?.cancel();
    if (moving() && current.animations.length) {
      for (const animation of current.animations) animation.reverse();
      await Promise.allSettled(current.animations.map(animation => animation.finished));
    }
    if (preview === current) resetCamera();
  }

  function animateCamera(current) {
    const button = camera.getBoundingClientRect();
    const display = screen.getBoundingClientRect();
    const percentX = px => (px / display.width * 100) + '%';
    const percentY = px => (px / display.height * 100) + '%';
    const origin = [
      percentY(button.top - display.top), percentX(display.right - button.right),
      percentY(display.bottom - button.bottom), percentX(button.left - display.left)
    ].join(' ');
    const animate = (element, frames, easing = 'linear') => {
      current.animations.push(element.animate(frames, {duration:440, easing, fill:'both'}));
    };
    const settle = 'cubic-bezier(.19,.87,.27,1)';
    animate(memory, [
      {inset:origin,borderRadius:'50%',backgroundColor:getComputedStyle(camera).backgroundColor},
      {inset:'0% 0% 0% 0%',borderRadius:getComputedStyle(screen).borderTopLeftRadius,backgroundColor:'#000'}
    ], settle);
    animate(glyph, [{opacity:1},{opacity:0,offset:.25},{opacity:0}]);
    animate(photo, [
      {opacity:0,transform:'scale(1.08)'},{opacity:0,offset:.20},
      {opacity:1,offset:.85},{opacity:1,transform:'scale(1)'}
    ]);
    for (const element of [wallpaper, clockFace]) {
      animate(element, [
        {transform:'scale(1)',filter:'brightness(1) blur(0px)'},
        {transform:'scale(.94)',filter:'brightness(.8) blur(2px)'}
      ], settle);
    }
  }

  camera.addEventListener('click', async () => {
    if (preview) return;
    const current = {animations:[], closing:false};
    preview = current;
    try {
      await photo.decode();
      if (preview !== current || !menu.open) return;
      lock.inert = home.inert = statusBar.inert = true;
      nextPhoto = (nextPhoto + 1) % photos.length;
      try { sessionStorage.setItem('phone-camera-next', String(nextPhoto)); } catch {}
      memory.hidden = false;
      memory.focus({preventScroll:true});
      if (moving()) {
        animateCamera(current);
        await current.animations[0].finished;
        if (preview !== current || current.closing) return;
        current.flash = flash.animate([{opacity:.9},{opacity:0}], {duration:130,easing:'ease-out'});
        await current.flash.finished;
      }
      if (preview === current && !current.closing) photoTimer = setTimeout(dismissCamera,1500);
    } catch {
      if (preview === current && !current.closing) resetCamera();
    }
  });
  memory.addEventListener('click', dismissCamera);
  menu.addEventListener('cancel', event => {
    if (!preview) return;
    event.preventDefault();
    dismissCamera();
  });
  // Scrub the same timeline with a finger, a mouse, or the Open menu button.
  const sheetEnd = .72;
  const duration = 560;
  const links = Array.from(apps.querySelectorAll('nav a'));
  let transition = null;
  let drag = null;
  let settleFrame = 0;
  let suppressClick = false;

  function clearTransition() {
    cancelAnimationFrame(settleFrame);
    if (transition) {
      for (const effect of transition.effects) effect.cancel();
      transition = null;
    }
    delete screen.dataset.unlocking;
    apps.inert = false;
    lock.inert = false;
  }

  function beginTransition(edgeReturn = false) {
    if (transition) return;
    const fromApps = screen.dataset.view === 'apps';
    const height = screen.clientHeight;
    transition = {progress:fromApps ? 1 : 0, effects:[]};
    lock.hidden = apps.hidden = false;
    apps.inert = lock.inert = true;
    screen.dataset.unlocking = '';
    function track(element, frames) {
      const effect = element.animate(frames, {duration, fill:'both'});
      effect.pause();
      transition.effects.push(effect);
    }
    if (edgeReturn) {
      track(lock, [{transform:'translateX(0)'}, {transform:'translateX(-101%)'}]);
      track(apps, [{transform:'translateX(35%)'}, {transform:'translateX(0)'}]);
      scrub(1);
      return;
    }
    track(lock, [
      {transform:'translateY(0)'}, {offset:sheetEnd, transform:'translateY(-101%)'},
      {transform:'translateY(-101%)'}
    ]);
    track(home, [
      {translate:'0 0',opacity:1}, {offset:sheetEnd,translate:'0 -' + height + 'px',opacity:0},
      {offset:.73,translate:'0 8px',opacity:0}, {translate:'0 0',opacity:1}
    ]);
    track(screen.querySelector(':scope > .phone-wallpaper'), [
      {filter:'brightness(.68)',opacity:1}, {offset:.55,filter:'brightness(.76) blur(2px)',opacity:1},
      {filter:'brightness(1) blur(0)',opacity:.44}
    ]);
    track(apps.querySelector('nav'), [
      {transform:'scale(1.95)'}, {offset:.60,transform:'scale(1.95)',easing:'cubic-bezier(.15,.75,.25,1)'},
      {transform:'scale(1)'}
    ]);
    track(apps.querySelector('h2'), [{opacity:0},{offset:.72,opacity:0},{opacity:1}]);
    links.forEach((link,index) => {
      const start = .59 + (index % 3) * .012 + Math.floor(index / 3) * .02;
      track(link, [
        {opacity:0,transform:'scale(1.12)'}, {offset:start,opacity:0},
        {offset:start+.14,opacity:1}, {opacity:1,transform:'scale(1)'}
      ]);
    });
    scrub(transition.progress);
  }

  function scrub(progress) {
    transition.progress = Math.max(0, Math.min(1, progress));
    for (const effect of transition.effects) effect.currentTime = transition.progress * duration;
    const label = transition.progress > sheetEnd ? 'Lock screen' : 'Open menu';
    if (home.firstElementChild.textContent !== label) home.firstElementChild.textContent = label;
  }

  function settle(open) {
    cancelAnimationFrame(settleFrame);
    const finish = () => {
      clearTransition();
      showApps(open);
    };
    if (!moving()) { finish(); return; }
    beginTransition();
    const start = transition.progress;
    const target = open ? 1 : 0;
    const time = Math.max(130, duration * Math.abs(target - start));
    const began = performance.now();
    function tick(now) {
      const fraction = Math.min(1, (now - began) / time);
      scrub(start + (target - start) * (1 - (1 - fraction) ** 2));
      if (fraction < 1) settleFrame = requestAnimationFrame(tick);
      else finish();
    }
    settleFrame = requestAnimationFrame(tick);
  }

  home.addEventListener('click', () => {
    if (!preview && !transition) settle(screen.dataset.view === 'lock');
  });
  screen.addEventListener('click', event => {
    if (event.detail && suppressClick) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, true);
  screen.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick = false;
    if (preview || transition) return;
    if (screen.dataset.view === 'apps') {
      const bounds = screen.getBoundingClientRect();
      if (event.clientX - bounds.left <= 26 && !event.target.closest('button,a')) {
        drag = {edge:true, id:event.pointerId, x:event.clientX, y:event.clientY, width:bounds.width, moved:false};
      }
      return;
    }
    const control = event.target.closest('button, a');
    if (control && control !== home) return;
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, moved:false,
      height:screen.clientHeight, lastY:event.clientY, lastTime:event.timeStamp, velocity:0};
  });
  screen.addEventListener('pointermove', event => {
    if (!drag || drag.id !== event.pointerId) return;
    if (!event.buttons) { endDrag(event,true); return; }
    if (drag.edge) {
      const dx = event.clientX - drag.x;
      if (!drag.moved) {
        if (Math.max(Math.abs(dx), Math.abs(event.clientY - drag.y)) < 6) return;
        if (dx <= Math.abs(event.clientY - drag.y)) { drag = null; return; }
        drag.moved = true;
        screen.setPointerCapture(event.pointerId);
      }
      if (moving()) {
        beginTransition(true);
        scrub(1 - dx / drag.width);
      }
      return;
    }
    const lift = drag.y - event.clientY;
    if (!drag.moved) {
      if (Math.abs(lift) < 5 || Math.abs(lift) < Math.abs(event.clientX - drag.x)) return;
      drag.moved = true;
      screen.setPointerCapture(event.pointerId);
    }
    drag.velocity = (drag.lastY - event.clientY) / Math.max(1,event.timeStamp - drag.lastTime);
    drag.lastY = event.clientY;
    drag.lastTime = event.timeStamp;
    if (moving() && (lift > 0 || transition)) {
      beginTransition();
      scrub(sheetEnd * lift / drag.height);
    }
  });
  function endDrag(event, cancelled) {
    if (!drag || drag.id !== event.pointerId) return;
    const gesture = drag;
    drag = null;
    if (!gesture.moved) return;
    suppressClick = true;
    if (screen.hasPointerCapture(event.pointerId)) screen.releasePointerCapture(event.pointerId);
    if (gesture.edge) {
      const complete = !cancelled && event.clientX - gesture.x >= Math.min(72, gesture.width * .22);
      if (transition || complete) settle(!complete);
      return;
    }
    const lift = gesture.y - event.clientY;
    if (!cancelled && lift < -70) { closePhone(); return; }
    const flick = lift > 24 && gesture.velocity > .42 && event.timeStamp - gesture.lastTime < 110;
    const open = !cancelled && (lift > Math.min(115, gesture.height * .25) || flick);
    if (open || transition) settle(open);
  }
  screen.addEventListener('pointerup', event => endDrag(event,false));
  screen.addEventListener('pointercancel', event => endDrag(event,true));
  screen.addEventListener('lostpointercapture', event => {
    if (event.target === screen) endDrag(event,true);
  });
  menu.querySelector('.phone-close').addEventListener('click',closePhone);
  menu.addEventListener('click', event => {
    if (event.target !== menu) return;
    const bounds = menu.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closePhone();
  });
  let touchStart;
  screen.addEventListener('touchstart', event => {
    touchStart = preview && event.touches.length === 1 ? event.touches[0] : null;
  }, {passive:true});
  screen.addEventListener('touchend', event => {
    if (!touchStart || !apps.hidden) return;
    const end = event.changedTouches[0];
    const dy = end.clientY - touchStart.clientY;
    if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(end.clientX - touchStart.clientX)) {
      if (preview && dy > 0) dismissCamera();
    }
    touchStart = null;
  }, {passive:true});
  document.addEventListener('visibilitychange', () => { if (!document.hidden && menu.open) syncClock(); });
  menu.addEventListener('close', () => {
    drag = null;
    suppressClick = false;
    clearTransition();
    resetCamera(false);
    clearTimeout(clockTimer);
    toggle.setAttribute('aria-expanded','false');
  });
}

if ('IntersectionObserver' in window && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal-enter');
      observer.unobserve(entry.target);
    }
  }, { threshold: .08 });
  document.querySelectorAll('.reveal,.editorial-content .bio p,.editorial-content .work-label,.editorial-content .text-link').forEach((element) => {
    if (element.getBoundingClientRect().top >= innerHeight) observer.observe(element);
  });
}

const presentation = document.querySelector('[data-local-original]');
if (presentation && !location.hostname.endsWith('.github.io')) {
  const original = document.createElement('source');
  original.type = 'video/mp4';
  original.src = presentation.dataset.localOriginal;
  presentation.prepend(original);
  presentation.load();
  const label = document.querySelector('[data-video-label]');
  label.textContent = 'Science fair presentation';
  presentation.addEventListener('loadedmetadata', () => {
    label.textContent = presentation.currentSrc === original.src
      ? 'Full science fair presentation'
      : 'Science fair preview · 14 seconds';
  });
}

const compose = document.querySelector('.compose');
if (compose) {
  compose.hidden = false;
  const form = compose.querySelector('form');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(form);
    const subject = encodeURIComponent(fields.get('subject').trim());
    const body = encodeURIComponent(`${fields.get('message').trim()}\r\n\r\n${fields.get('name').trim()} (${fields.get('email').trim()})`);
    location.href = `mailto:${form.dataset.recipient}?subject=${subject}&body=${body}`;
  });
}

const copy = document.querySelector('[data-copy]');
if (copy && navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(copy.dataset.copy);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = 'Copy the email address from the link above.';
    }
  });
}

const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector('.portrait-stage');
const reactor = document.querySelector('.reactor-stage');
const reactorBackdrop = reactor?.querySelector('.reactor-backdrop');
const scrollCover = document.querySelector('.portrait-cover');
if ('IntersectionObserver' in window && (reactorBackdrop || scrollCover)) {
  const visibility = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      target.classList.toggle('ambient-offscreen', !isIntersecting);
      if (target === reactorBackdrop && isIntersecting) scheduleScroll();
    }
  });
  if (reactorBackdrop) visibility.observe(reactorBackdrop);
  if (scrollCover) visibility.observe(scrollCover);
}
const introduction = document.querySelector('#fieldwork');
const motionButtons = document.querySelectorAll('.motion-toggle');
const ring = document.querySelector('.cursor-ring');
const root = document.documentElement;
root.classList.add('motion-ready');
let paused = false;
try { paused = sessionStorage.getItem('portfolio-motion') === 'paused'; } catch {}
function moving() { return !paused && !motionPreference.matches; }
if ('IntersectionObserver' in window) {
  const headingObserver = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      if (moving()) target.classList.add('letters-enter');
      headingObserver.unobserve(target);
    }
  });
  document.querySelectorAll('.blur-heading').forEach(heading => headingObserver.observe(heading));
}
function syncMotion() {
  document.body.classList.toggle('motion-off', !moving());
  if (!moving()) {
    document.body.classList.add('intro-read');
    document.querySelectorAll('.letters-enter').forEach(heading => heading.classList.remove('letters-enter'));
  }
  for (const button of motionButtons) {
    button.hidden = motionPreference.matches;
    button.textContent = paused ? 'Resume motion' : 'Pause motion';
  }
  hideCursor();
  sizeProjects();
  updateScroll();
}
motionButtons.forEach(button => button.addEventListener('click', () => {
  paused = !paused;
  try { sessionStorage.setItem('portfolio-motion', paused ? 'paused' : 'on'); } catch {}
  syncMotion();
}));
const clampProgress = value => Math.max(0, Math.min(1, value));
const experienceBands = document.querySelector('.experience-groups');
const experienceSections = experienceBands ? [...experienceBands.querySelectorAll(':scope > section')] : [];
let guide, guideLinks;
if (experienceSections.length) {
  guide = document.createElement('nav');
  guide.className = 'experience-guide';
  guide.setAttribute('aria-label', 'Experience sections');
  guideLinks = experienceSections.map(section => {
    const heading = section.querySelector('h2');
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.getAttribute('aria-label') || heading.textContent;
    guide.append(link);
    return link;
  });
  const groups = document.createElement('div');
  groups.className = 'experience-list';
  groups.append(...experienceSections);
  experienceBands.append(guide, groups);
}
const trace = document.querySelector('.editorial-content .work-grid, .bio .entries');
const stops = trace ? [...trace.children] : [];
let route, head, routeLength;
if (stops.length) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('class','scroll-trace');
  svg.setAttribute('aria-hidden','true');
  route = document.createElementNS(svg.namespaceURI,'path');
  head = document.createElementNS(svg.namespaceURI,'circle');
  head.setAttribute('r','3');
  svg.append(route, head);
  trace.prepend(svg);
}
function measureRoute() {
  if (!route) return;
  const base = trace.getBoundingClientRect();
  const points = stops.map(stop => {
    const box = stop.getBoundingClientRect();
    return [Math.max(5, box.left-base.left-9), box.top-base.top+12];
  });
  let d = 'M '+points[0][0]+' 0';
  let previousX = points[0][0];
  for (const [x,y] of points) {
    if (x !== previousX) d += ' V '+Math.max(1,y-16)+' H '+x;
    d += ' V '+y;
    previousX = x;
  }
  route.setAttribute('d',d);
  routeLength = route.getTotalLength();
  route.style.strokeDasharray = String(routeLength);
}
const ink = introduction?.querySelector('.wipe-ink');
const readingPanel = introduction?.querySelector('.wrap');
const archive = document.querySelector('.photo-archive');
const projectTrack = document.querySelector('[aria-label="Project index"] .work-grid');
const projectWindow = projectTrack?.parentElement;
const projectStage = projectWindow?.closest('.project-index');
let lines = [], travel = 0;

function measureReading() {
  if (!ink) return;
  const node = ink.firstChild;
  const range = document.createRange();
  const bounds = ink.getBoundingClientRect();
  if (!bounds.width || !bounds.height) return;
  lines = [];
  for (const match of node.textContent.matchAll(/\S+/g)) {
    range.setStart(node, match.index);
    range.setEnd(node, match.index + match[0].length);
    for (const box of range.getClientRects()) {
      const lastLine = lines.at(-1);
      if (lastLine && Math.abs(lastLine.y - box.top) < 1) lastLine.right = box.right;
      else lines.push({y:box.top, left:box.left, right:box.right});
    }
  }
  lines = lines.map((line,i) => ({
    left:100*(line.left-bounds.left)/bounds.width, right:100*(line.right-bounds.left)/bounds.width,
    top:i ? 100*((lines[i-1].y+line.y)/2 + range.getBoundingClientRect().height/2 - bounds.top)/bounds.height : 0,
  }));
  introduction.classList.toggle('read-pin', ink.offsetHeight + 140 < innerHeight);
  scheduleScroll();
}
function fillReading(progress) {
  if (!lines.length) return;
  const distance = clampProgress(progress)*lines.length;
  const index = Math.min(lines.length-1, Math.floor(distance));
  const line = lines[index];
  const edge = line.left + (line.right-line.left)*(distance-index);
  const top = line.top, bottom = lines[index+1]?.top ?? 100;
  ink.style.clipPath = distance >= lines.length ? 'none' :
    `polygon(0 0,100% 0,100% ${top}%,${edge}% ${top}%,${edge}% ${bottom}%,0 ${bottom}%)`;
}
function sizeProjects() {
  if (!projectStage) return;
  const eligible = moving() && innerWidth >= 900 && innerHeight >= 560 && stops.length > 1 && !projectTrack.querySelector('details[open]');
  projectStage.classList.toggle('rail-layout',eligible);
  travel = eligible ? Math.max(0,projectWindow.scrollWidth-projectWindow.clientWidth) : 0;
  if (!travel || projectTrack.offsetHeight > innerHeight - 104) {
    projectStage.classList.remove('rail-layout');
    travel = 0;
  }
  projectStage.style.setProperty('--rail-travel',travel+'px');
  if (!travel) projectWindow.scrollLeft = 0;
}
if (projectWindow) {
  projectWindow.addEventListener('toggle', () => {sizeProjects();scheduleScroll()},true);
  projectWindow.addEventListener('focusin', event => {
    const card = event.target.closest('.work');
    if (!travel || !card || !card.matches(':focus-within') || !event.target.matches(':focus-visible')) return;
    const offset = Math.min(travel,card.offsetLeft-projectTrack.offsetLeft);
    window.scrollTo(0,scrollY+projectStage.getBoundingClientRect().top+offset);
  });
}

function updateEditorialMotion() {
  if (!introduction) return;
  const active = moving();
  const focusY = innerHeight * .57;
  const statementTop = introduction.getBoundingClientRect().top;
  const pin = introduction.classList.contains('read-pin');
  const distance = Math.max(1,introduction.offsetHeight-readingPanel.offsetHeight);
  const wipe = !active ? 1 : pin ? clampProgress(-statementTop/distance/.94) :
    clampProgress((innerHeight*.87-statementTop)/(innerHeight*.55));
  fillReading(wipe);
  introduction.style.setProperty('--reading-scale',1+.025*wipe);
  if (archive) {
    const progress = active ? clampProgress((innerHeight-archive.getBoundingClientRect().top)/(innerHeight*.53)) : 1;
    archive.style.setProperty('--arrival',progress);
    const phase = String(Math.min(3,Math.floor(progress*4)));
    if (archive.dataset.phase !== phase) archive.dataset.phase = phase;
  }
  const railProgress = travel ? clampProgress(-projectStage.getBoundingClientRect().top/travel) : 0;
  if (travel) {
    projectWindow.scrollLeft = railProgress*travel;
    projectStage.style.setProperty('--rail-progress',railProgress);
    const index = Math.round(railProgress*(stops.length-1));
    stops.forEach((card,i)=>card.classList.toggle('current-project',i===index));
  }
  const exit = active ? clampProgress(-scrollCover.getBoundingClientRect().top / scrollCover.offsetHeight) : 0;
  scrollCover.style.setProperty('--lift', (-32*Math.sin(exit*Math.PI/2))+'px');
  scrollCover.style.setProperty('--cover-ink', String(1-.55*exit*exit));
  scrollCover.style.setProperty('--title-scale',1-.09*exit*exit);
  reactor.style.setProperty('--back-scale',1+.016*exit);
  reactor.style.setProperty('--back-drift', (exit*18)+'px');
  if (!travel && route && routeLength) {
    const first = stops[0].getBoundingClientRect(), last = stops.at(-1).getBoundingClientRect();
    const progress = active ? clampProgress((focusY-first.top)/Math.max(1,last.top+Math.min(150,last.height)-first.top)) : 1;
    route.style.strokeDashoffset = String((1-progress)*routeLength);
    const point = route.getPointAtLength(progress*routeLength);
    head.setAttribute('cx',point.x); head.setAttribute('cy',point.y);
    for (const stop of stops) stop.classList.toggle('stop-reached', !active || stop.getBoundingClientRect().top <= focusY);
  }
  if (guide) {
    let index = 0;
    experienceSections.forEach((section,i) => {if (section.getBoundingClientRect().top <= focusY) index = i;});
    experienceSections.forEach((section,i)=>section.classList.toggle('current-chapter',i===index));
    guideLinks.forEach((link,i) => {
      if (i===index) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');
    });
    guide.dataset.position = (index+1)+' / '+guideLinks.length;
    const chapter = experienceSections[index].getBoundingClientRect();
    const within = clampProgress((focusY-chapter.top)/Math.max(1,chapter.height));
    guide.style.setProperty('--progress', active ? (index+within)/guideLinks.length : 1);
  }
}

let pendingScroll = false;
const brandLogo = document.querySelector('.masthead .brand img');
function updateContrast(element) {
  if (!element || element.hidden || menu?.open) return;
  const rect = element.getBoundingClientRect();
  const layers = document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
  let remaining = 1, brightness = 0;
  for (const layer of layers) {
    if (layer.closest('.masthead')) continue;
    // The desktop homepage Menu sits over the darker half of the hero.
    const onHomeBackdrop = element === toggle && layer.matches('.wallet-page .wallet-landing') &&
      matchMedia('(min-width: 761px)').matches;
    const color = getComputedStyle(layer, onHomeBackdrop ? '::before' : null)
      .backgroundColor.match(/^rgba?\(([^)]+)\)$/);
    if (!color) continue;
    const [r, g, b, alpha = 1] = color[1].split(',').map(Number);
    brightness += remaining * alpha * (.2126*r + .7152*g + .0722*b);
    remaining *= 1 - alpha;
    if (!remaining) break;
  }
  element.classList.toggle('on-ink', brightness + remaining * 255 < 117);
}
function updateCoverOcclusion() {
  if (!reactorBackdrop || reactorBackdrop.classList.contains('ambient-offscreen')) return;
  const bounds = reactorBackdrop.getBoundingClientRect();
  const artwork = reactorBackdrop.querySelector('.reactor').getBoundingClientRect();
  const left = Math.max(0,bounds.left,artwork.left);
  const right = Math.min(innerWidth,bounds.right,artwork.right);
  let edge = Math.max(0,bounds.top,artwork.top);
  const bottom = Math.min(innerHeight,bounds.bottom,artwork.bottom);
  for (const section of reactor.children) {
    if (edge >= bottom) break;
    if (section === reactorBackdrop) continue;
    const rect = section.getBoundingClientRect();
    if (rect.top > edge + .5 || rect.bottom <= edge || rect.left > left || rect.right < right) continue;
    const style = getComputedStyle(section);
    if (style.backgroundColor.startsWith('rgb(') && style.opacity === '1')
      edge = rect.bottom;
  }
  reactor.classList.toggle('reactor-covered', edge >= bottom || right <= left);
}
if (reactorBackdrop || scrollCover) {
  function syncAmbientVisibility() {
    document.documentElement.classList.toggle('ambient-hidden', document.hidden);
    if (!document.hidden) scheduleScroll();
  }
  document.addEventListener('visibilitychange', syncAmbientVisibility);
  syncAmbientVisibility();
}
function updateScroll() {
  pendingScroll = false;
  updateContrast(brandLogo);
  updateContrast(toggle);
  updateEditorialMotion();
  updateCoverOcclusion();
  if (stage && window.scrollY < stage.offsetHeight + 200) {
    const offset = moving() ? window.scrollY : 0;
    stage.style.setProperty('--portrait-y', Math.min(offset * .1,55) + 'px');
    stage.style.setProperty('--type-y', Math.min(offset * .2,105) + 'px');
  }
}
function scheduleScroll() {
  if (!pendingScroll) { pendingScroll = true; requestAnimationFrame(updateScroll); }
}
if (toggle || stage || introduction) {
  window.addEventListener('scroll', scheduleScroll, {passive:true});
  window.addEventListener('resize', scheduleScroll);
  window.addEventListener('pageshow', scheduleScroll);
  window.introComplete?.then(scheduleScroll);
  scheduleScroll();
}
if (trace) {
  const observeSize = new ResizeObserver(() => { measureRoute(); scheduleScroll(); });
  observeSize.observe(trace);
  stops.forEach(stop => observeSize.observe(stop));
}
if (introduction) {
  const resizeEditorial = () => {sizeProjects(); measureReading();};
  new ResizeObserver(measureReading).observe(ink.parentElement);
  window.addEventListener('resize',resizeEditorial);
  document.fonts.ready.then(resizeEditorial);
  resizeEditorial();
}
motionPreference.addEventListener('change',syncMotion);
syncMotion();

let cursorFrame = 0;
let pointerX = 0, pointerY = 0, ringX = 0, ringY = 0;
function hideCursor() {
  root.classList.remove('cursor-visible');
  ring.classList.remove('over-control');
}
function followPointer() {
  cursorFrame = 0;
  if (!root.classList.contains('cursor-visible')) return;
  ringX += (pointerX - ringX) * .24;
  ringY += (pointerY - ringY) * .24;
  ring.style.transform = 'translate(' + ringX + 'px,' + ringY + 'px)';
  if (Math.abs(pointerX-ringX) + Math.abs(pointerY-ringY) > .4) cursorFrame = requestAnimationFrame(followPointer);
}
function movePortfolioCursor(event) {
  if (event.pointerType !== 'mouse' || menu.open ||
      event.target.closest('input,textarea,video')) { hideCursor(); return; }
  pointerX = event.clientX; pointerY = event.clientY;
  ring.classList.toggle('over-control', Boolean(event.target.closest('button:enabled,a[href],summary')));
  if (!moving() || !root.classList.contains('cursor-visible')) { ringX = pointerX; ringY = pointerY; }
  root.classList.add('cursor-visible');
  if (!cursorFrame) cursorFrame = requestAnimationFrame(followPointer);
}
if (!document.querySelector('.journal-main')) {
  document.addEventListener('pointermove', movePortfolioCursor, {passive:true});
}
root.addEventListener('pointerleave', hideCursor);
window.addEventListener('blur', hideCursor);
document.addEventListener('keydown', hideCursor);
document.querySelectorAll('.quick-preview').forEach(details => {
  details.addEventListener('toggle', () => { if (!details.open) details.querySelector('video').pause(); });
});

// Bend the live backdrop towards the center of each pill, strongest at its rim.
function installControlLenses() {
  if (!CSS.supports('backdrop-filter', 'url("#lens")')) return;
  const ns = 'http://www.w3.org/2000/svg';
  const definitions = document.createElementNS(ns, 'svg');
  definitions.setAttribute('width', '0');
  definitions.setAttribute('height', '0');
  definitions.setAttribute('aria-hidden', 'true');
  definitions.style.position = 'absolute';
  document.body.append(definitions);
  for (const [index, control] of document.querySelectorAll('.overview-link,.menu-toggle').entries()) {
    const id = 'control-lens-' + index;
    const filter = document.createElementNS(ns, 'filter');
    filter.id = id;
    filter.setAttribute('color-interpolation-filters', 'sRGB');
    filter.setAttribute('filterUnits', 'userSpaceOnUse');
    filter.setAttribute('x', '0');
    filter.setAttribute('y', '0');
    const map = document.createElementNS(ns, 'feImage');
    map.setAttribute('preserveAspectRatio', 'none');
    map.setAttribute('result', 'surface');
    const bend = document.createElementNS(ns, 'feDisplacementMap');
    bend.setAttribute('in', 'SourceGraphic');
    bend.setAttribute('in2', 'surface');
    bend.setAttribute('xChannelSelector', 'R');
    bend.setAttribute('yChannelSelector', 'G');
    bend.setAttribute('scale', '24');
    filter.append(map, bend);
    definitions.append(filter);
    new ResizeObserver(() => {
      const w = control.offsetWidth, h = control.offsetHeight;
      if (!w || !h) return;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      const pixels = ctx.createImageData(w, h);
      const radius = h / 2;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const dx = x - Math.max(radius, Math.min(w - radius, x));
          const dy = y - radius;
          const distance = Math.hypot(dx, dy);
          const rim = Math.max(0, Math.min(1, 1 - (radius - distance) / 10));
          const strength = 125 * rim * rim / (distance || 1);
          const i = (y * w + x) * 4;
          pixels.data[i] = 128 - dx * strength;
          pixels.data[i + 1] = 128 - dy * strength;
          pixels.data[i + 3] = 255;
        }
      }
      ctx.putImageData(pixels, 0, 0);
      for (const node of [map, filter]) {
        node.setAttribute('width', w);
        node.setAttribute('height', h);
      }
      map.setAttribute('href', canvas.toDataURL());
      control.style.setProperty('--lens-filter', 'url("#' + id + '")');
    }).observe(control);
  }
}
installControlLenses();

function refreshContributionCalendar() {
  const calendar = document.querySelector('.github-calendar');
  if (!calendar) return;

  const grid = calendar.querySelector('.contribution-grid');
  const dateLabel = calendar.querySelector('time');
  async function refresh() {
    try {
      const response = await fetch('/api/github-contributions', { signal: AbortSignal.timeout(8000) });
      if (!response.ok) return;
      const { asOf, days } = await response.json();
      if (!Array.isArray(days) || !days.length || asOf < dateLabel.dateTime) return;

      const cells = document.createDocumentFragment();
      days.forEach(([date, level, label], index) => {
        const cell = document.createElement('i');
        cell.dataset.level = level;
        cell.title = `${date} · ${label}`;
        if (index === 0) cell.style.gridRowStart = new Date(`${date}T00:00:00Z`).getUTCDay() + 1;
        cells.append(cell);
      });
      grid.replaceChildren(cells);
      dateLabel.parentElement.hidden = false;
      dateLabel.dateTime = asOf;
      dateLabel.textContent = asOf;
    } catch {
      // Keep the last rendered calendar if the live endpoint is unavailable.
    }
  }

  refresh();
  setInterval(() => {
    if (!document.hidden) refresh();
  }, 10 * 60 * 1000);
}
refreshContributionCalendar();
