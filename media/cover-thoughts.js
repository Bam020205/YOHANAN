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
  new ResizeObserver(layout).observe(cover);
  compact.addEventListener('change', layout);
  document.fonts.ready.then(layout);
})();
