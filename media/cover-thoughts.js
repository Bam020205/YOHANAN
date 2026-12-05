(() => {
  const cover = document.querySelector('.portrait-cover');
  const layer = cover.querySelector('.cover-thoughts');
  const notes = [...layer.children];
  // Anchors follow the open space around each portrait and its headline.
  const anchors = {
    overview: [[.04,.08],[.47,.06],[.76,.18],[.76,.32],[.04,.47],[.38,.51],[.05,.76],[.48,.83],[.76,.75],[.71,.91]],
    about: [[.04,.07],[.42,.07],[.76,.12],[.18,.60],[.52,.52],[.73,.65],[.05,.68],[.36,.77],[.63,.87],[.85,.91]],
    projects: [[.04,.08],[.44,.08],[.06,.49],[.76,.51],[.38,.57],[.77,.68],[.04,.80],[.58,.78],[.34,.89],[.76,.91]],
    experience: [[.04,.07],[.45,.08],[.79,.13],[.05,.46],[.37,.51],[.73,.57],[.08,.77],[.44,.72],[.65,.82],[.78,.92]]
  };
  const phone = {
    overview:[[.04,.08],[.57,.10],[.04,.45],[.60,.55],[.07,.75],[.62,.88]],
    about:[[.04,.08],[.55,.09],[.06,.33],[.55,.40],[.06,.68],[.35,.82]],
    projects:[[.04,.08],[.58,.10],[.04,.38],[.54,.51],[.05,.71],[.33,.84]],
    experience:[[.04,.08],[.58,.10],[.06,.36],[.56,.45],[.06,.70],[.46,.85]]
  };
  const page = Object.keys(anchors).find(key => cover.classList.contains('cover-' + key));
  const desktop = anchors[page].map(([x,y], i) => [i,x,y]);
  const mobile = phone[page].map(([x,y], i) => [[0,1,2,3,5,9][i],x,y]);
  const compact = matchMedia('(max-width:650px)');

  function layout() {
    if (cover.querySelector('.cover-letter-run')) return;
    const base = layer.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(cover.querySelector('.cover-sentence')).fontSize);
    layer.style.fontSize = size / 2 + 'px';
    const occupied = [];
    // Measure individual text lines so notes can sit beside a wrapped heading.
    for (const element of cover.querySelectorAll('.cover-title,.cover-sentence,.cover-meta,.cover-caption,.cover-link')) {
      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        range.selectNodeContents(walker.currentNode);
        for (const rect of range.getClientRects()) {
          occupied.push({left:rect.left-base.left, right:rect.right-base.left,
            top:rect.top-base.top, bottom:rect.bottom-base.top});
        }
      }
    }
    const sizes = notes.map(note => [note.offsetWidth, note.offsetHeight]);
    for (const note of notes) note.style.visibility = 'hidden';
    for (const [index, horizontal, vertical] of compact.matches ? mobile : desktop) {
      if (!sizes[index]) continue;
      const [width,height] = sizes[index];
      const targetX = base.width * horizontal;
      const targetY = base.height * vertical;
      const left = base.width * .03, right = base.width * .97 - width;
      const top = base.height * .065, bottom = base.height - height - 8;
      const xs = [targetX,left,right], ys = [targetY,top,bottom];
      for (const rect of occupied) {
        xs.push(rect.left-width-8, rect.right+8);
        ys.push(rect.top-height-8, rect.bottom+8);
      }
      let distance = Infinity, position;
      for (const x of xs) for (const y of ys) {
        if (x < left || x > right || y < top || y > bottom) continue;
        const score = (x-targetX)**2 + (y-targetY)**2;
        if (score >= distance || occupied.some(rect =>
          x < rect.right+8 && x+width > rect.left-8 && y < rect.bottom+8 && y+height > rect.top-8)) continue;
        position = {left:x,right:x+width,top:y,bottom:y+height};
        distance = score;
      }
      if (!position) continue;
      occupied.push(position);
      Object.assign(notes[index].style, {left:position.left+'px',top:position.top+'px',visibility:'visible'});
    }
  }
  // Animate temporary glyphs, then restore the original typography and text nodes.
  const portrait = cover.querySelector('.cover-subject');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const enabled = () => !reduced.matches && !document.body.classList.contains('motion-off');
  async function enter() {
    if (!enabled()) return;
    cover.classList.add('cover-preparing');
    try { await Promise.all([portrait.decode(), document.fonts.ready]); } catch {}
    cover.classList.remove('cover-preparing');
    if (!enabled()) return;
    layout();
    const animations = [];
    const replacements = [];
    const ease = getComputedStyle(cover).getPropertyValue('--ease').trim();
    function animate(el, frames, delay, duration, easing = ease) {
      animations.push(el.animate(frames, { delay, duration, easing, fill:'backwards' }));
    }
    animate(portrait, [{opacity:0,translate:'0 36px'}, {opacity:1,translate:'0 0'}], 0, 450);
    function letters(el, start, spread) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      const count = Array.from(el.textContent.replace(/\s/g,'')).length;
      let i = 0;
      for (const node of nodes) {
        const group = document.createElement('span');
        group.className = 'cover-letter-run';
        for (const token of node.data.split(/(\s+)/)) {
          if (!token.trim()) { group.append(token); continue; }
          const word = document.createElement('i');
          word.className = 'cover-word';
          group.append(word);
          for (const char of token) {
            const glyph = document.createElement('i');
            glyph.className = 'cover-glyph';
            glyph.textContent = char;
            word.append(glyph);
            const delay = start + spread * i++ / Math.max(1,count-1);
            animate(glyph,[{translate:"0 -110%"},{translate:"0 0"}],delay,220);
          }
        }
        node.replaceWith(group);
        replacements.push([group,node]);
      }
    }
    // Reveal the existing line boxes. Their shaping, wrapping and alignment
    // stay identical throughout the entrance, including its final frame.
    const title = cover.querySelector('.cover-title');
    const lines = title.children.length ? [...title.children] : [title];
    const total = lines.reduce((sum,line)=>sum+line.textContent.length,0);
    let start = 450;
    const masks = [];
    let letterIndex = 0;
    for (const line of lines) {
      const count = line.textContent.length;
      if (page === 'overview' && line.firstChild?.nodeType === Node.TEXT_NODE) {
        const original = line.firstChild;
        const box = line.getBoundingClientRect();
        const ink = getComputedStyle(line).color;
        const range = document.createRange();
        let offset = 0;
        for (const character of original.data) {
          range.setStart(original, offset);
          offset += character.length;
          range.setEnd(original, offset);
          const bounds = range.getBoundingClientRect();
          const mask = document.createElement('i');
          mask.className = 'overview-letter-mask';
          mask.setAttribute('aria-hidden','true');
          mask.style.color = ink;
          mask.style.left = (bounds.left-box.left)+'px';
          const glyph = document.createElement('i');
          glyph.textContent = character;
          mask.append(glyph);
          line.append(mask);
          masks.push(mask);
          animate(glyph,[{transform:'translateY(60%) skewY(3deg)',opacity:0},
            {transform:'translateY(0) skewY(0deg)',opacity:1}],
            450+150*letterIndex++/Math.max(1,total-1),350,'cubic-bezier(.22,1.12,.36,1)');
        }
        line.classList.add('overview-line-enter');
        continue;
      }
      const time = 500 * count / total;
      animate(line,[{clipPath:'inset(-10% 100% -10% -5%)'}, {clipPath:'inset(-10% -5% -10% -5%)'}],
        start,time,'steps('+Math.max(1,count)+', end)');
      start += time;
    }
    const statement = cover.querySelector('.cover-sentence');
    animate(statement,[{opacity:0,filter:'blur(4px)'},{opacity:getComputedStyle(statement).opacity,filter:'blur(0px)'}],950,450);
    notes.forEach((note,i)=>letters(note,1400+140*i/Math.max(1,notes.length-1),190));
    function finish() {
      clearTimeout(timer);
      observer.disconnect();
      reduced.removeEventListener('change',finish);
      animations.forEach(a=>a.cancel());
      masks.forEach(mask=>mask.remove());
      lines.forEach(line=>line.classList.remove('overview-line-enter'));
      replacements.forEach(([group,node])=>group.replaceWith(node));
      layout();
    }
    const observer = new MutationObserver(()=>{if (!enabled()) finish()});
    const timer = setTimeout(finish,1950);
    observer.observe(document.body,{attributes:true,attributeFilter:['class']});
    reduced.addEventListener('change',finish);
  }
  enter();
  new ResizeObserver(layout).observe(cover);
  compact.addEventListener('change', layout);
  document.fonts.ready.then(layout);
})();
