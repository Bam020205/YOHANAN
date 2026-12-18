import { escape } from '../admin/editor/portfolio-views.mjs';

export function glyphCase(root, back, release, asset) {
  const views = release.views.map(view => [asset(view.image), escape(view.label), escape(view.caption)]);
  const engineering = release.engineering.map(item => [escape(item.title), escape(item.body)]);
  if (!views.length) throw Error('Keep at least one Glyph screenshot');
  const version = escape(release.version);
  const installer = 'https://github.com/Bam020205/YOHANAN/releases/download/glyph-v' + version + '/Glyph-' + version + '-x64-Setup.exe';
  const dir = root + 'media/glyph/';
  return `<article class="glyph">
    <div class="g-paper"><div class="g-wrap">
      <a class="g-back" href="${back}">← All projects</a>
      <div class="g-hero">
        <div>
          <h1><img src="${dir}symbol-256.png" alt=""><img src="${dir}wordmark.svg" alt="Glyph"></h1>
          <p class="g-title">${escape(release.title)}<br><i>${escape(release.emphasis)}</i></p>
          <p class="g-intro">${escape(release.intro)}</p>
          <div class="g-actions"><a class="g-cta" href="#download"><svg aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/></svg>Get Glyph</a>
          <a href="${dir}try.html" target="_blank" rel="noopener">Try a notebook <svg class="arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11"/></svg></a></div>
          <small>v${version} · Windows x64 · ${escape(release.size)}</small>
        </div>
        <figure class="g-demo">
          <button type="button" aria-pressed="false" data-toggle data-revealed="${asset(release.revealed)}" data-alt="${escape(release.revealedAlt)}"><img src="${asset(release.covered)}" width="1742" height="1170" fetchpriority="high" alt="${escape(release.coveredAlt)}"><span>Reveal the answers</span></button>
        </figure>
      </div>
    </div></div>
    <section class="g-wrap g-section g-split">
      <div><small>01 / Motivation</small><h2>${escape(release.motivation)}</h2></div>
      <div><p>${escape(release.why)}</p>
      <p>${escape(release.inspiration)}</p>
      <p>${escape(release.links)}</p></div>
    </section>
    <section class="g-studio dark"><div class="g-wrap g-section">
      <small>02 / Inside Glyph</small><h2>${escape(release.gallery)}</h2>
      <div class="g-tabs">${views.map(([id,label,caption],i)=>`<button type="button" data-view="${id}" data-caption="${caption}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
      <figure><a href="${views[0][0]}" target="_blank" rel="noopener"><img loading="lazy" src="${views[0][0]}" alt="${views[0][2]}" width="1742" height="1170"></a><figcaption aria-live="polite">${views[0][2]}</figcaption></figure>
      <p>${escape(release.design)}</p>
    </div></section>
    <section class="g-wrap g-section g-split"><div><small>03 / Interactive HTML</small><h2>${escape(release.interactive)}</h2></div>
    <div><p>${escape(release.sharing)}</p>
    <p>${escape(release.example)}</p>
    <a class="g-cta" href="${dir}binary-search.html" target="_blank" rel="noopener">Try binary search</a></div></section>
    <section class="g-wrap g-section g-split"><div><small>04 / Engineering</small><h2>${escape(release.technical)}</h2></div>
      <div>${engineering.map(([title,body])=>`<details><summary>${title}</summary><p>${body}</p></details>`).join('')}</div>
    </section>
    <section class="g-paper" id="download"><div class="g-wrap g-section g-split">
      <div><small>05 / Test release · v${version}</small><h2>${escape(release.download)}</h2><p>Windows x64 · ${escape(release.size)}</p>
      <a class="g-cta" data-installer hidden href="${installer}">Download for Windows</a>
      <p data-platform>Available for Windows x64 only.</p></div>
      <div><p>${escape(release.notes)}</p><p>This test build is unsigned. Windows may display a publisher warning. Verify the <a href="${installer}.sha256" download>SHA-256 checksum</a> before running setup. If you’re upgrading, close Glyph and back up your full library first. Older versions may be unable to open upgraded vaults.</p>
      <p>${escape(release.setup)}</p>
      <a href="https://github.com/Bam020205/YOHANAN/releases/tag/glyph-v${version}">View release notes on GitHub</a></div>
    </div></section>
  </article>`;
}
