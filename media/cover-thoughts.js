(() => {
  const cover = document.querySelector('.portrait-cover');
  const layer = cover.querySelector('.cover-thoughts');
  const notes = [...layer.children];
  const desktop = [[0,.032,.085],[1,.32,.082],[2,.035,.485],[3,.73,.495],[4,.33,.54],[5,.77,.61],[6,.04,.80],[7,.67,.77],[8,.37,.70],[9,.72,.89]];
  const mobile = [[0,.03,.10],[1,.48,.34],[2,.035,.388],[3,.04,.75],[5,.56,.65],[9,.035,.855]];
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
      const [width,height] = sizes[index];
      const targetX = base.width * horizontal;
      const targetY = base.height * vertical;
      const left = base.width * .03, right = base.width * .97 - width;
      const top = base.height * .065, bottom = base.height - height - 8;
      const xs = [targetX,left,right], ys = [targetY,top,bottom];
      for (const rect of occupied) {
        xs.push(rect.left-width-5, rect.right+5);
        ys.push(rect.top-height-3, rect.bottom+3);
      }
      let distance = Infinity, position;
      for (const x of xs) for (const y of ys) {
        if (x < left || x > right || y < top || y > bottom) continue;
        const score = (x-targetX)**2 + (y-targetY)**2;
        if (score >= distance || occupied.some(rect =>
          x < rect.right+5 && x+width > rect.left-5 && y < rect.bottom+3 && y+height > rect.top-3)) continue;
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
