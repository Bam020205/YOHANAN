(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const navigation = performance.getEntriesByType('navigation')[0]?.type;
  const internal = document.referrer && new URL(document.referrer).origin === location.origin;
  if (reduced.matches || navigation === 'back_forward' || (internal && navigation !== 'reload')) return;
  try {
    if (sessionStorage.getItem('portfolio-motion') === 'paused') return;
  } catch {}

  const root = document.documentElement;
  const scrollbar = innerWidth - root.clientWidth;
  if (scrollbar > 0) root.style.scrollbarGutter = 'stable';
  root.classList.add('drawing-intro');
  let complete;
  window.introComplete = new Promise(resolve => { complete = resolve; });
  const canvas = document.createElement('canvas');
  canvas.className = 'mascot-drawing';
  canvas.setAttribute('aria-hidden', 'true');
  let frame;
  const timeout = setTimeout(finish, 5000);
  reduced.addEventListener('change', finish);
  window.addEventListener('pagehide', finish);

  function finish() {
    clearTimeout(timeout);
    cancelAnimationFrame(frame);
    reduced.removeEventListener('change', finish);
    window.removeEventListener('pagehide', finish);
    root.classList.remove('drawing-intro');
    if (scrollbar > 0) root.style.removeProperty('scrollbar-gutter');
    document.body?.removeAttribute('inert');
    root.style.removeProperty('--paper-opacity');
    canvas.remove();
    complete();
  }

  // Trace the original drawing in its 1140 × 675 crop. The paths expose
  // the scanned graphite, including the gaps between pencil strokes.
  const strokes = [
    [205, 54, 'M236 270 Q145 360 65 350 Q32 317 95 274 C212 199 204 83 358 73 Q569 8 832 102 C951 27 971 214 1030 293 Q1126 389 1040 389 Q957 374 925 297'],
    [385, 53, 'M925 274 C936 525 770 632 514 618 C356 612 269 505 268 421 L254 260'],
    [775, 89, 'M261 262 Q247 183 319 121 L300 291 L369 102 L399 290 L428 90 L462 280 L483 87 L526 289 L538 72 L581 333 L596 85 L662 304 L658 101 L712 283 L728 109 L760 306 L797 127 L812 310 L836 135 L856 290 L867 164 L916 299'],
    [825, 47, 'M418 407 q13 -24 26 1 l-19 6'],
    [876, 47, 'M726 423 q16 -22 28 6 l-20 3'],
    [960, 42, 'M535 515 Q573 470 596 517']
  ];

  async function start() {
    if (!root.classList.contains('drawing-intro')) return;
    document.body.inert = true;
    const logo = document.querySelector('.masthead .brand img');
    if (!logo) return finish();
    await logo.decode();
    if (!root.classList.contains('drawing-intro')) return;
    const paths = strokes.map(([end, width, d], index) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      return {start:strokes[index-1]?.[0] || 0, end, width, path,
        ink:new Path2D(d), length:path.getTotalLength()};
    });
    // Extra room above and to the right for the pencil.
    canvas.width = 690;
    canvas.height = 480;
    canvas.style.width = '1380px';
    canvas.style.height = '960px';
    const ctx = canvas.getContext('2d');
    ctx.scale(.5,.5);
    ctx.translate(0, 285);
    ctx.lineJoin = ctx.lineCap = 'round';
    root.append(canvas);

    function draw(time) {
      ctx.clearRect(0, -285, 1380, 960);
      let tip;
      if (time < 960) {
        for (const stroke of paths) {
          const fraction = Math.min(1, (time-stroke.start)/(stroke.end-stroke.start));
          const distance = fraction * stroke.length;
          ctx.lineWidth = stroke.width;
          ctx.setLineDash([distance, stroke.length+1]);
          ctx.stroke(stroke.ink);
          if (fraction < 1) {
            tip = stroke.path.getPointAtLength(distance);
            break;
          }
        }
        ctx.globalCompositeOperation = 'source-in';
      }
      ctx.drawImage(logo, 0, 0, 1140, 675);
      ctx.globalCompositeOperation = 'source-over';
      if (!tip) return;
      ctx.save();
      ctx.translate(tip.x, tip.y);
      ctx.rotate(.63 + .045*Math.sin(time/46));
      ctx.globalAlpha = Math.min(1, (960-time)/42);
      ctx.fillStyle = '#202020';
      ctx.fill(new Path2D('M0 0 L-17 -49 V-252 Q-17 -267 0 -267 Q17 -267 17 -252 V-49 Z'));
      ctx.fillStyle = '#ddd9d2';
      ctx.fill(new Path2D('M-14 -47 H14 L4 -15 H-4 Z'));
      ctx.fillStyle = '#686868';
      ctx.fillRect(-10,-248,4,192);
      ctx.restore();
    }

    clearTimeout(timeout);
    let began;
    let drawn = false;
    function tick(now) {
      began ??= now;
      const time = now - began;
      if (time >= 1500) return finish();
      if (!drawn) draw(time);
      drawn = time >= 960;
      const rect = logo.getBoundingClientRect();
      const width = Math.min(innerWidth*.42, innerHeight*.38, 240);
      const progress = Math.max(0, Math.min(1, (time-960)/290));
      const ease = progress*progress*(3-2*progress);
      const scale = (width + (Math.min(rect.width,rect.height*1140/675)-width)*ease)/1140;
      const x = innerWidth/2 + (rect.left + rect.width/2 - innerWidth/2)*ease;
      const y = innerHeight/2 + (rect.top + rect.height/2 - innerHeight/2)*ease;
      canvas.style.transform = 'translate(' + (x-570*scale) + 'px,' + (y-622.5*scale) + 'px) scale(' + scale + ')';
      if (time >= 1250) root.style.setProperty('--paper-opacity', (1500-time)/250);
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  document.addEventListener('DOMContentLoaded', () => start().catch(finish), {once:true});
})();
