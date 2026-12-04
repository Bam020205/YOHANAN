const back = 'M0 56A22 22 0 0 1 22 34L146 34C170 34 172 0 198 0L318 0A22 22 0 0 1 340 22L340 250A22 22 0 0 1 318 272L22 272A22 22 0 0 1 0 250Z';
const front = 'M0 22A22 22 0 0 1 22 0L118 0C144 0 146 32 172 32L318 32A22 22 0 0 1 340 54L340 176A22 22 0 0 1 318 198L22 198A22 22 0 0 1 0 176Z';
import { escape } from './admin/editor/portfolio-views.mjs';

export function glassWallet(sections, root, pageUrl, asset, backArt) {
  // Keep the first three destinations on the visible face of the closed stack.
  const stack = [...sections.slice(3), ...sections.slice(0, 3)];
  const sheets = stack.map(({path, label, art}, i) => {
    const texture = art
      ? `<img class="gf-sheet-art" src="${asset(art)}" alt="">`
      : '<span class="gf-lines" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
    return `<a class="gf-sheet${art ? ' gf-sheet--art' : ''}" href="${pageUrl(root, path)}"
      style="--gf-slot:${stack.length > 1 ? 2*i/(stack.length-1)-1 : 0};--gf-depth:${stack.length-1-i};--gf-jx:${i%2 ? 2 : -2}px;--gf-jr:${i%2 ? -1 : 1}deg;z-index:${i+1}">
      ${texture}<span class="gf-sheet-head"><span class="gf-sheet-name">${escape(label)}</span><span class="gf-sheet-meta">Section</span></span></a>`;
  }).join('\n');
  return `<div class="wallet-display"><nav class="gf-root" aria-label="Portfolio sections" data-place="bottom-left">
    <div class="gf-stage"><div class="gf-tilt">
      <div class="gf-shadow" aria-hidden="true"></div>
      <div class="gf-back" style="clip-path:path('${back}')" aria-hidden="true"><img class="gf-art" src="${asset(backArt)}" alt=""><div class="gf-back-sheen"></div></div>
      <svg class="gf-rim gf-back-rim" viewBox="0 0 340 272" aria-hidden="true"><path d="${back}"/></svg>
      <div class="gf-front" style="clip-path:path('${front}')">
        <div class="gf-tint"></div><div class="gf-spec"></div>
        <svg class="gf-rim gf-front-rim" viewBox="0 0 340 198" aria-hidden="true"><defs><linearGradient id="wallet-rim" x2="0" y2="1"><stop stop-color="white"/><stop offset=".35" stop-color="white" stop-opacity=".35"/><stop offset="1" stop-color="white" stop-opacity=".12"/></linearGradient></defs><path d="${front}" stroke="url(#wallet-rim)"/></svg>
        <button type="button" class="gf-hit" aria-controls="wallet-sections" aria-expanded="false" aria-label="Open portfolio sections"></button>
        <div class="gf-label"><span class="gf-title">Portfolio</span><span class="gf-meta">${sections.length} sections</span></div>
      </div>
      <div class="gf-files" id="wallet-sections">${sheets}</div>
      <button type="button" class="gf-key gf-key--add" aria-controls="wallet-sections" aria-expanded="false" aria-label="Open portfolio sections"><svg class="gf-glyph gf-glyph--plus" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5v15M4.5 12h15"/></svg></button>
    </div></div></nav></div>`;
}
