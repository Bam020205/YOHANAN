import {escape as text} from './portfolio-views.mjs';

export function coverView(route, cover, {settings, identity, asset, script = '', cta = '', href = ''}) {
  const meta = cover.meta ?? (route === 'overview' ? settings.location : identity.display);
  const caption = cover.caption ?? (route === 'overview' ? settings.headline : route === 'about' ? identity.full : '');
  const signature = route === 'overview' ? settings.signature : route === 'about' ? settings.aboutHeadline : '';
  const title = route === 'overview' ? cover.title.split(/\s+/).map(w => '<span>' + text(w) + '</span>').join(' ') : text(cover.title);
  const positions = ['desktop','mobile'].filter(key => Number.isFinite(Number(cover[key])))
    .map(key => '--subject-' + key + ':' + Number(cover[key]) + '%').join(';');
  return `<header class="portrait-cover cover-${route}">
    <div class="cover-meta"><span>${text(cover.eyebrow)}</span><span>${text(meta)}</span></div>
    <h1 class="cover-title">${title}</h1><p class="cover-sentence">${text(cover.subtitle)}</p>
    <div class="cover-thoughts" aria-hidden="true">${(cover.thoughts || []).map(p => '<span>' + text(p) + '</span>').join('')}</div>
    ${script ? '<script defer src="' + text(script) + '"></script>' : ''}
    <img class="cover-subject" style="${positions}" src="${text(asset(cover.portrait))}" alt="${text(cover.alt)}" fetchpriority="high">
    <p class="cover-caption">${text(caption)}${signature ? '<em>' + text(signature) + '</em>' : ''}</p>
    ${cta ? '<a class="cover-link" href="' + text(href) + '">' + text(cta) + ' <svg viewBox="0 0 16 16" aria-hidden="true" width="1em" height="1em" style="vertical-align:-0.15em;margin-left:0.2em;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"><path d="M4 4l8 8M12 5v7H5"/></svg></a>' : ''}</header>`;
}

export function renderBlocks(items, {asset, feeds, sections = []}) {
  const photo = p => p.image ? `<figure><img src="${text(asset(p.image))}" alt="${text(p.alt)}" loading="lazy">${p.caption ? '<figcaption>' + text(p.caption) + '</figcaption>' : ''}</figure>` : '';
  const links = items => '<ul>' + items.map(i => `<li><a href="${text(i.url)}">${text(i.label)}</a></li>`).join('') + '</ul>';
  const blocks = (items || []).filter(b => b.visible !== false).map(b => {
    let content = '';
    switch (b.type) {
      case 'shared': return renderBlocks(sections.find(s => s.slug === b.section)?.blocks,{asset,feeds});
      case 'text': content = (b.body || '').split(/\n\s*\n/).filter(Boolean).map(p => '<p>' + text(p) + '</p>').join(''); break;
      case 'photo': content = photo(b); break;
      case 'gallery': content = (b.photos || []).map(photo).join(''); break;
      case 'links': content = links((b.links || []).filter(i => /^https?:\/\//i.test(i.url))); break;
      case 'feed': content = links((feeds[b.feed] || []).slice(0,b.limit || 100)); break;
    }
    return `<section>${b.heading ? '<h2>' + text(b.heading) + '</h2>' : ''}${content}</section>`;
  });
  return blocks.join('');
}
export function customPage(page, options) {
  return `<article class="wrap section custom-page"><h1>${text(page.title)}</h1><p class="lede">${text(page.description)}</p>${renderBlocks(page.blocks,options)}</article>`;
}
