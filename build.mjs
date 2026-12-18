import { build as bundle } from 'esbuild';
import { glassWallet } from './glass-wallet.mjs';
import { headline, biography } from './admin/editor/home-view.mjs';
import { glyphCase } from './scripts/glyph.mjs';
import { escape as html, newest, projectOrder, portfolioSelection, portfolioViews } from './admin/editor/portfolio-views.mjs';
import {coverView, customPage, renderBlocks} from './admin/editor/editorial-views.mjs';
import { entries, journalPages, campusFeature, paper, author, publication } from './journal.mjs';
import { buildStoryCards } from './scripts/build-story-cards.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactorBackdrop } from './reactor.mjs';
import { blurHeading } from './headings.mjs';
import { socialIcon } from './social-icons.mjs';

const records = JSON.parse(readFileSync(new URL('./content/portfolio.json', import.meta.url), 'utf8'));
const { settings, experiences } = records;
const { editorial, groups, photos, categories } = records;
const { identity, navigation, copy } = editorial;
const overviewLayout = editorial['overview-layout'];
const aboutLayout = editorial['about-layout'];
const name = html(identity.full);
const display = html(identity.display);
const visible = items => (items || []).filter(item => item.visible !== false);
const extraPages = visible(records.pages);
for (const article of entries) {
  if (!categories.some(c => c.slug === article.categoryId)) throw Error('Choose an existing category for Journal entry ' + article.slug);
}
for (const item of experiences) {
  if (!groups.some(g => g.slug === item.group)) throw Error('Choose an existing group for Experience entry ' + item.slug);
}

await bundle({
  entryPoints: ['scripts/photo-archive.tsx'], outfile: 'media/photo-archive.js',
  bundle: true, minify: true, define: {'process.env.NODE_ENV': '"production"'}
});
await bundle({entryPoints:['scripts/rover-preview.js'],outfile:'media/rover-preview.js',bundle:true,minify:true,format:'esm'});
await buildStoryCards(entries, {masthead: paper.masthead, author});
const journalURL = 'https://abramseneca.vercel.app/journal/';
const feedItems = entries.map(entry => {
  const url = journalURL + entry.slug + '/';
  return `<item><title>${html(entry.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(entry.stamp).toUTCString()}</pubDate><category>${html(entry.category)}</category><description>${html(entry.storyExcerpt)}</description></item>`;
});
writeFileSync(new URL('./journal/feed.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${html(paper.title)}</title><link>${journalURL}</link><description>Journal entries by ${html(author)}</description>${feedItems.join('\n')}</channel></rss>\n`);
const { categories: toolCategories = [] } = JSON.parse(
  readFileSync(new URL('./content/tools.json', import.meta.url), 'utf8')
);
const projects = [...records.projects].sort(projectOrder);
const linkedProjects = projects.filter(p => p.slug !== 'glyph');
const { selected, slides } = portfolioSelection(projects, experiences, overviewLayout.count, photos, overviewLayout);
writeFileSync('content/journal-index.json',JSON.stringify(entries.map(({slug,title,categoryId}) => ({slug,title,categoryId})),null,2) + '\n');
const journalRoutes = new Set(journalPages.map(([route]) => route));
const email = html(settings.email);
const arrow = (direction = 'out') => `<svg class="arrow arrow-${direction}" viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 16 16 4M5 4h11v11"/></svg>`;
const socialLinks = (wallet = false) => settings.socials?.map(({label, url}) => {
  const icon = wallet ? socialIcon(label) : '';
  const content = wallet ? `${icon}<span>${html(label)}</span>` : `${html(label)} ${arrow()}`;
  return `<a class="${wallet ? 'wallet-social-link' : 'social-link'}" href="${html(url)}" target="_blank" rel="noopener noreferrer" aria-label="${html(label)} profile (opens in a new tab)">${content}</a>`;
}).join('') || '';
const editorialIntro = (label, focus, statement) => `<div class="overview-rail"><span>${html(label)}</span><a href="#fieldwork">Scroll down ↓</a><span>${html(settings.location)}</span></div>
    <section id="fieldwork" class="intro-statement dark section" aria-label="Introduction">
      <div class="wrap reveal"><p class="eyebrow">${html(focus)}</p><p class="statement-words">${html(statement)}<span class="wipe-ink" aria-hidden="true">${html(statement)}</span></p></div>
    </section>`;
const nav = (navigation.items || []).map(item => ({...item, path: item.route === 'home' ? '' : item.route}))
  .filter(item => !item.path.startsWith('pages/') || extraPages.some(p => item.path === 'pages/' + p.slug));
const encodePath = (path) => path.split('/').map(encodeURIComponent).join('/');
const pageUrl = (root, route = '') => `${root}${route ? `${route}/` : ''}index.html`;
const heading = (label, title, intro) => `
  <header class="page-head wrap">
    <p class="eyebrow kicker">${label}</p>
    ${blurHeading(title, { level: 1 })}
    <p class="lede entrance">${intro}</p>
  </header>`;

function views(root) {
  return portfolioViews({
    asset: path => root + encodePath(path.slice(1)),
    page: route => pageUrl(root, route),
    heading: (title, level, id) => blurHeading(title, {level, id}),
    arrow: arrow(), groups,
    journalExists: slug => journalRoutes.has('journal/' + slug),
    projectExists: slug => projects.some(project => project.slug === slug),
  });
}

const certs = JSON.parse(readFileSync(new URL('./certifications/records.json', import.meta.url), 'utf8'));
const contributions = aboutLayout.githubUser !== "Bam020205" ? {asOf:"",days:[]} : JSON.parse(readFileSync(new URL('./content/github-contributions.json', import.meta.url), 'utf8'));
function credentials(root) {
  const issuers = [...new Set(certs.map(c => c.issuer))];
  const issuerLabel = name => copy.issuers?.find(i => i.name === name)?.display || name;
  if (copy.issuerOrder === 'alphabetical') issuers.sort((a,b) => issuerLabel(a).localeCompare(issuerLabel(b)));
  const anchor = issuer => encodeURIComponent(issuer.toLowerCase().replaceAll(' ', '-'));
  const asset = path => html(root + encodePath(path.slice(1)));
  return `<div class="credential-index">
    <nav aria-label="Certificate issuers"><p class="eyebrow">Issuers</p>${issuers.map(issuer => `<a href="#${encodeURIComponent(anchor(issuer))}">${html(issuerLabel(issuer))}</a>`).join('')}</nav>
    <div>${issuers.map(issuer => `<section class="issuer" id="${anchor(issuer)}">${blurHeading(issuerLabel(issuer), { level: 2 })}<ul class="cert-list">${certs.filter(cert => cert.issuer === issuer).map(cert => {
      const src = asset(cert.file);
      const fullDate = cert.date.length === 10;
      const date = new Date((fullDate ? cert.date : cert.date + '-01') + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', day: fullDate ? 'numeric' : undefined, timeZone: 'UTC' });
      return `<li class="credential"><a class="cert-image" href="${src}" aria-label="View ${html(cert.title)} certificate"><img src="${asset(cert.thumbnail || cert.file)}" alt="" loading="lazy"></a>
        <div><p class="eyebrow">${date}</p>${blurHeading(cert.title)}<p>${html(cert.type)}</p>${cert.credential_id ? `<p>Credential ID · ${html(cert.credential_id)}</p>` : ''}
        <a class="text-link" href="${src}">View certificate</a>${cert.verification ? ` <a class="text-link" href="${html(cert.verification)}">Verify with ${html(cert.issuer)}</a>` : ''}</div></li>`;
    }).join('')}</ul></section>`).join('')}</div></div>`;
}

const icons = {
  Journal: 'M3 4h18v16H3z M6 8h5v4H6z M14 8h4 M14 11h4 M6 15h12',
  Home: 'M3 11l9-8 9 8v10h-6v-7H9v7H3z',
  Overview: 'M3 3h8v12H3z M14 3h7v6h-7z M14 12h7v9h-7z M3 18h8v3H3z',
  About: 'M8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0 M4 21c0-8 16-8 16 0',
  Projects: 'M2 7h8l2 3h10v10H2z M3 7V4h7l2 3h8v3',
  Experience: 'M3 8h18v13H3z M8 8V4h8v4 M3 13q9 5 18 0',
  Certifications: 'M6 3h12v13H6z M8 16v6l4-3 4 3v-6 M9 7h6 M9 10h5',
  Contact: 'M2 5h20v14H2z M2 6l10 8L22 6',
};

const asset = (root, path) => html(root + encodePath(path.slice(1)));
const cssAsset = (root, path) => asset(root,path).replaceAll("'",'%27').replaceAll('(','%28').replaceAll(')','%29');
function cover(root, route) {
  const selectedVisible = visible(overviewLayout.sections).some(s => s.kind === 'projects');
  return coverView(route, editorial['cover-' + route], {
    identity, settings, asset: p => root + encodePath(p.slice(1)), script: root + 'media/cover-thoughts.js',
    cta: route === 'overview' ? overviewLayout.cta : '',
    href: selectedVisible && selected.length ? '#selected' : pageUrl(root,'projects'),
  });
}
function pageIntro(route) {
  const c = editorial['cover-' + route];
  return editorialIntro(c.title, c.introLabel, c.intro);
}
function overviewSections(root) {
  return visible(overviewLayout.sections).map(({kind, heading, section}) => {
    switch (kind) {
      case 'shared': return sharedSection(root,section);
      case 'introduction': return editorialIntro(heading, settings.focus, settings.introduction);
      case 'archive': return slides.length ? `<section class="photo-archive" aria-labelledby="archive-title"><header><h2 id="archive-title">${html(heading)}</h2><span>${html(overviewLayout.archiveSubtitle)}</span></header>
        <div class="archive-fallback">${slides.map(slide => views(root).slideCard(slide)).join('')}</div>
        <div id="archive-stage" data-author="${display}" data-mark="${html(identity.mark)}"></div><script src="${root}media/photo-archive.js" defer></script></section>` : '';
      case 'projects': return selected.length ? `<section class="section wrap" id="selected" aria-labelledby="selected-title">${blurHeading(heading,{level:2,id:'selected-title'})}${views(root).projectGrid(selected,true)}</section>` : '';
      case 'article': return campusFeature(root, entries, heading, overviewLayout.featuredArticle);
    }
  }).join('');
}
function aboutSections(root) {
  const layout = visible(aboutLayout.sections);
  const sections = layout.map(({kind, heading, section}) => {
    if (kind === 'shared') return sharedSection(root,section);
    if (kind === 'introduction') return editorialIntro(heading, aboutLayout.sections?.find(s => s.kind === 'interests')?.heading || editorial['cover-about'].eyebrow, settings.aboutIntro);
    const title = blurHeading(heading, {level:2});
    if (kind === 'tools') {
      const tools = toolCategories.filter(c => c.tools?.length).map(c =>
        `<div class="tools-row"><h3>${html(c.label)}</h3><ul>${c.tools.map(t => `<li>${t.icon ? '<img src="' + asset(root,t.icon) + '" alt="" width="26" height="26" loading="lazy">' : ''}<span>${html(t.name)}</span></li>`).join('')}</ul></div>`).join('');
      const panel = tools ? `<section class="section tools-section dark"><div class="wrap tools-panel">${title}${tools}</div></section>` : '';
      if (!aboutLayout.showGithub) return panel;
      return `${panel}
        <section class="section github-activity dark" aria-labelledby="github-activity-title">
          <div class="wrap">
            <h2 id="github-activity-title">${html(aboutLayout.githubTitle)}</h2>
            <a class="github-calendar" href="https://github.com/${html(aboutLayout.githubUser)}#js-contribution-activity">
              <span>${html(aboutLayout.githubLabel)} ${arrow()}</span><small${contributions.asOf ? "" : " hidden"}>Through <time datetime="${html(contributions.asOf)}">${html(contributions.asOf)}</time></small>
              <span class="contribution-grid" aria-hidden="true">${contributions.days.map(([date, level, label]) => `<i data-level="${level}" title="${html(date + ' · ' + label)}"></i>`).join('')}</span>
            </a>
          </div>
        </section>`;
    }
    const body = kind === 'education' ? (aboutLayout.schools || []).map(s => {
      const dates = [s.start, s.end].filter(Boolean).join('–') + (s.status === 'Current' && s.end ? ' expected' : '');
      return `<div class="entry reveal"><dt><span class="eyebrow">${html(s.label || dates || s.status)}</span><strong>${html(s.school)}</strong></dt><dd>${html(s.program)}${s.notes ? '<p>' + html(s.notes) + '</p>' : ''}</dd></div>`;
    }).join('') : (settings.bio || []).map(p => '<p>' + html(p) + '</p>').join('');
    return body ? {column: '<div>' + title + (kind === 'education' ? '<dl class="entries">' + body + '</dl>' : body) + '</div>'} : '';
  });
  let out = '', columns = '';
  const flush = () => {if (columns) out += '<section class="section editorial-content dark"><div class="wrap bio">' + columns + '</div></section>'; columns = '';};
  for (const section of sections) {
    if (section?.column) columns += section.column;
    else {flush(); out += section;}
  }
  flush();
  return out;
}
function sharedSection(root,slug) {
  const entry = records.sections.find(s => s.slug === slug);
  return entry ? '<section class="wrap section custom-page">' + renderBlocks(entry.blocks, {asset:p=>root+encodePath(p.slice(1)),feeds:contentFeeds(root)}) + '</section>' : '';
}
function extraSections(root,route) {
  return (editorial['cover-'+route].sections || []).map(slug => sharedSection(root,slug)).join('');
}
function contentFeeds(root) {
  return {
    projects: linkedProjects.map(p => ({label:p.title,url:pageUrl(root,'projects/'+p.slug)})),
    articles: entries.map(p => ({label:p.title,url:pageUrl(root,'journal/'+p.slug)})),
    experiences: [...experiences].sort(newest).map(p => ({label:p.title,url:pageUrl(root,'experience')+'#experience-'+p.slug})),
    certificates: certs.map(p => ({label:p.title,url:root+encodePath(p.file.slice(1))}))
  };
}
const deskValues = {deskTitle:html(copy.deskTitle),deskMessage:html(copy.deskMessage),publication:html(publication)};
const catImage = copy.cat ? asset('../',copy.cat) : html(copy.catUrl);
const cat = catImage ? '<img src="' + catImage + '" alt="Cat guarding the writing desk">' : '';
deskValues.cat = cat && copy.catLink ? '<a href="' + html(copy.catLink) + '">' + cat + '</a>' : cat;
writeFileSync('admin/index.html',readFileSync('scripts/desk-template.html','utf8').replace(/\{\{(\w+)\}\}/g,(_,key) => deskValues[key]));
const pages = [
  ...journalPages,
  ...extraPages.map(p => ['pages/' + p.slug, p.title, p.description, root =>
    customPage(p, {asset: path => root + encodePath(path.slice(1)), feeds: contentFeeds(root),sections:records.sections})]),
  ['', identity.full, 'Explore the work, experience and credentials of ' + identity.display + '.', (root) => {
    const sections = nav.filter(item => item.wallet);
    const backdrop = identity.background ? 'url(&quot;' + asset(root,identity.background) + '&quot;)' : 'none';
    return `<section class="wallet-landing" ${identity.background === '/media/half-background.webp' ? '' : `style="--profile-image:${backdrop}" `}aria-labelledby="wallet-title">
      <div class="home-doodles" aria-hidden="true">
        ${['camera', 'drums', 'coding', 'cat', 'flex', 'saber', 'rocket'].filter(key => identity[key]).map(key =>
          `<img class="doodle-${key}" src="${asset(root,identity[key])}" alt="">`).join('')}
      </div>
      <header class="wallet-heading">
        <h1 id="wallet-title">${headline(settings.homeHeadline)}${headline(settings.secondLine)}</h1>
        <p class="scholar">${html(settings.subtitle)}</p>
        <a class="overview-link" href="${pageUrl(root,'overview')}">${html(settings.overviewLabel)} ${arrow()}</a>
      </header>
      ${sections.length ? glassWallet(sections, root, pageUrl, path => asset(root,path), navigation.walletBack) : ''}
      <div class="profile-note">
        <h2 class="profile-title">${identity.clover ? `<img src="${asset(root,identity.clover)}" alt="">` : ''}<span>${html(settings.meet)}<br>${html(settings.human)}</span></h2>
        <p class="profile-bio">${biography(settings)}</p>
        <dl class="home-stats" aria-label="Portfolio statistics">
          <div><dt><a href="${pageUrl(root,'projects')}">${html(settings.projectLabel)}</a></dt><dd>${projects.length}</dd></div>
          <div><dt><a href="${pageUrl(root,'certifications')}">${html(settings.certificateLabel)}</a></dt><dd>${certs.length}</dd></div>
          <div><dt>${html(settings.visitLabel)}</dt><dd data-visit-total aria-label="Visit count unavailable">—</dd></div>
        </dl>
      </div>
      <img class="desk-portrait" src="${asset(root,identity.headshot)}"
        ${identity.headshot === '/media/portraits/home-profile-1100.webp' ? `srcset="${[400,720,1100].map(width => asset(root,`/media/portraits/home-profile-${width}.webp`) + ' ' + width + 'w').join(', ')}"
        sizes="(max-width: 760px) calc(55vw - 22px), max(537px, 74.6svh)"` : ''}
        width="1100" height="1556" fetchpriority="high" alt="${html(identity.portraitAlt)}">
    </section>`;
  }],
  ['overview', 'Portfolio overview', settings.introduction, (root) => `
    <div class="overview-cover-band">${cover(root,'overview')}</div>
    ${overviewSections(root)}`],
  ['about', 'About', 'Education, interests, and skills.', (root) => `
    ${cover(root,'about')}
    ${aboutSections(root)}`],
  ['projects', 'Projects', 'Selected projects and case studies.', (root) => `
    <div class="editorial-cover-band">${cover(root,'projects')}</div>
    ${pageIntro('projects')}
    ${projects.some(p => p.slug === 'determinator') ? `<section class="rover-study" aria-label="DeTerminator rover and Arduino sketch"><figure class="rover-preview"><canvas role="img" aria-label="DeTerminator rover rendered in colored dots"></canvas><img src="${root}media/determinator-cutout.webp" alt="DeTerminator rover with front sensors and tracks"><figcaption>TO FIND OUT</figcaption></figure><section class="rover-source"><h2>DeTerminator.ino</h2><pre tabindex="0" role="region" aria-label="Scrollable Arduino source code"><code>${html(readFileSync(new URL("./media/determinator.ino", import.meta.url),"utf8").trim())}</code></pre></section></section><script type="module" src="${root}media/rover-preview.js"></script>` : ''}
    <section class="section editorial-content dark project-index" aria-label="Project index"><div class="project-rail"><div class="wrap">${projects.length ? views(root).projectGrid(projects) : '<p>Projects will appear here.</p>'}</div></div></section>${extraSections(root,'projects')}`],
  ...projects.map(project => [`projects/${project.slug}`, project.title, project.intro, root => {
    if (project.slug === 'glyph') return glyphCase(root, pageUrl(root, 'projects'), editorial.glyph, path => asset(root,path));
    const index = linkedProjects.indexOf(project);
    return views(root).projectCase(project, linkedProjects.length > 1 ? linkedProjects[(index + 1) % linkedProjects.length] : null);
  }]),
  ['experience', 'Experience', 'Student organizations, volunteering, training, and academic achievements.', (root) => `
    <div class="editorial-cover-band">${cover(root,'experience')}</div>
    ${pageIntro('experience')}
    <div class="editorial-content dark experience-groups">${experiences.length ? views(root).experiencesPage(experiences) : '<p class="wrap section">Experience updates will appear here.</p>'}</div>${extraSections(root,'experience')}`],
  ['certifications', 'Certifications', 'Course accomplishments and certificates of attendance and participation.', (root) => `
    ${heading(html(copy.certLabel), copy.certTitle, html(copy.certIntro))}
    <section class="section light-section" aria-label="Credentials"><div class="wrap">
      ${credentials(root)}
    </div></section>`],
  ['contact', 'Contact', 'Email, phone, and social profiles for ' + identity.display + '.', root => `
    <header class="page-head wrap">${blurHeading('Contact', { level: 1 })}<p class="lede entrance">${html(copy.contactIntro || settings.location)}</p></header>
    <div class="light-section"><div class="wrap contact-grid section">
      <section aria-label="Contact details">
        <div class="contact-line">
          <p class="eyebrow">Email</p>
          <a class="email-link" href="mailto:${email}">${email}</a>
          <button class="copy-button" type="button" data-copy="${email}" hidden>Copy email</button>
          <span class="copy-status" role="status"></span>
        </div>
        ${settings.phone || settings.dial ? `<div class="contact-line"><p class="eyebrow">Phone</p>${settings.dial ? `<a href="tel:${html(settings.dial)}">${html(settings.phone || settings.dial)}</a>` : html(settings.phone)}</div>` : ''}${settings.resume ? `
        <div class="contact-line"><a href="${asset(root,settings.resume)}" download>${html(settings.resumeLabel)} ${arrow()}</a></div>` : ''}
        ${settings.socials?.length ? `<div class="contact-line"><p class="eyebrow">Social profiles</p>${socialLinks()}</div>` : ''}
      </section>
      <section class="compose" hidden aria-labelledby="compose-title">
        ${blurHeading('Draft an email', { level: 2, id: 'compose-title' })}
        <form data-recipient="${email}">
          <label>Your name <input name="name" autocomplete="name" required></label>
          <label>Your email <input name="email" type="email" autocomplete="email" required></label>
          <label>Subject <input name="subject" required></label>
          <label>Message <textarea name="message" rows="4" required></textarea></label>
          <button class="button" type="submit">${html(copy.emailButton)}</button>
        </form>
      </section>
    </div></div>`],
];

for (const [route, defaultTitle, defaultDescription, render, story] of pages) {
  const metadata = identity.metadata?.find(m => m.route === (route || 'home'));
  const title = metadata?.title || defaultTitle;
  const description = metadata?.description || defaultDescription;
  const isJournal = route === 'journal' || route.startsWith('journal/');
  const project = projects.find(item => route === 'projects/' + item.slug);
  const share = story || project;
  const origin = 'https://abramseneca.vercel.app';
  const preview = share?.cover || identity.share;
  const previewUrl = origin + html(encodePath(preview));
  const previewAlt = html(share?.alt || identity.shareAlt);
  // Journal excerpts already contain escaped text from the article renderer.
  const shareDescription = story?.excerpt ? story.excerpt.replaceAll('"', '&quot;') : html(description);
  const root = route ? '../'.repeat(route.split('/').length) : './';
  const navLinks = nav.filter(item => item.phone).map(({path, label, icon}) => {
    const active = path === route || (path && route.startsWith(`${path}/`));
    const current = active ? ` aria-current="${path === route ? 'page' : 'location'}"` : '';
    return `<a href="${pageUrl(root, path)}"${current}><span class="app-icon" aria-hidden="true">${icon ? `<img src="${asset(root,icon)}" alt="">` : `<svg viewBox="0 0 24 24"><path d="${icons[path ? path[0].toUpperCase()+path.slice(1) : 'Home'] || icons.Overview}"/></svg>`}</span>${html(label)}</a>`;
  }).join('');
  const output = fileURLToPath(new URL(`./${route ? `${route}/` : ''}index.html`, import.meta.url));
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${html(description)}">
  <meta name="theme-color" content="#ffffff">
  ${identity.logo === '/media/doodles/face.webp' ? `<link rel="preload" as="image" href="${root}media/doodles/face.webp">
  <script src="${root}media/mascot-intro.js"></script>` : ''}
  <meta property="og:type" content="${story ? 'article' : 'website'}">
  <meta property="og:title" content="${html(title)}">
  <meta property="og:description" content="${shareDescription}">
  <meta property="og:url" content="${origin}/${route ? route+'/' : ''}">
  <meta property="og:image" content="${previewUrl}">
  <meta property="og:image:alt" content="${previewAlt}">${preview === '/media/portfolio-social.png' ? `
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="2384">
  <meta property="og:image:height" content="1486">` : ''}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${previewUrl}">
  <meta name="twitter:image:alt" content="${previewAlt}">
  ${identity.logo ? `<link rel="icon" href="${asset(root,identity.logo)}">` : ''}
  <title>${html(title)}${route ? ' | ' + name : ''}</title>
  <link rel="stylesheet" href="${root}site.css">${route === 'projects/glyph' ? `
  <link rel="stylesheet" href="${root}media/glyph/case.css"><script defer src="${root}media/glyph/case.js"></script>` : ''}
  <link rel="stylesheet" href="${root}headings.css">${route === '' ? `
  <link rel="stylesheet" href="${root}wallet.css">

  ${nav.some(item => item.wallet) ? `<script src="${root}wallet.js" defer></script>` : ''}` : ''}${route === '' || route === 'about' ? `
  <link rel="preload" href="${root}media/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>` : ''}
  ${isJournal ? `<link rel="stylesheet" href="${root}journal.css"><link rel="alternate" type="application/rss+xml" title="${html(paper.title)}" href="${root}journal/feed.xml"><script defer src="${root}journal/signup.js"></script>` : `<link rel="stylesheet" href="${root}reactor.css">`}
  ${story ? `<script src="${root}journal/share.js" defer></script>` : ''}<script src="${root}site.js" defer></script>
  <script src="${root}visits.js" defer></script>
</head>
<body id="top" class="${route === 'overview' ? 'front-page' : ['about', 'projects', 'experience'].includes(route) ? 'interior editorial-page' : route ? 'interior' : 'wallet-page'}">
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead wrap">
    <a class="brand" href="${pageUrl(root)}" aria-label="${name}, home">${identity.logo ? `<img src="${asset(root,identity.logo)}" alt="${html(identity.mark)}">` : html(identity.mark)}</a>
    <nav class="desktop-nav" aria-label="Main navigation">${navLinks}</nav>
    <button class="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false" hidden><svg width="15" height="19" viewBox="0 0 16 21" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="1" width="12" height="19" rx="3.4"/><path d="M6 3.6h4m-3.7 14h3.4" stroke-linecap="round"/></svg>Menu</button>
  </header>
  <dialog id="menu" aria-label="Portfolio phone">
    <div class="phone-screen" data-view="lock">
      <div class="phone-wallpaper" style="background-image:url(\'${cssAsset(root,navigation.wallpaper)}\')" aria-hidden="true"></div>
      <div class="phone-status"><span aria-hidden="true">${display}</span><i class="phone-island" aria-hidden="true"></i>
        <button type="button" class="phone-close" aria-label="Close phone" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10m0-10L7 17"/></svg></button>
      </div>
      <div class="phone-lock">
        <div class="phone-wallpaper" style="background-image:url(\'${cssAsset(root,navigation.wallpaper)}\')" aria-hidden="true"></div>
        <div class="phone-clock"><span class="phone-date"></span><time class="phone-time"></time></div>
        <div class="phone-actions">
          <button type="button" class="glass-key flashlight" aria-label="Dark phone theme" aria-pressed="false" title="Switch phone theme"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v3H7zM8 8h8l-2 4v8a2 2 0 0 1-4 0v-8z"/><circle cx="12" cy="15" r=".85"/></svg></button>
          <button type="button" class="glass-key camera" aria-label="Open camera preview" title="Open camera preview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.2"/></svg></button>
        </div>
      </div>
      <div class="phone-apps" hidden><h2>Portfolio</h2><nav aria-label="Portfolio apps">${navLinks}</nav></div>
      <button class="phone-home" type="button"><span>Open menu</span><i aria-hidden="true"></i></button>
      <button type="button" class="phone-memory" aria-label="Camera preview. Return to lock screen" hidden><img data-src="${asset(root,navigation.camera)}" alt="${html(navigation.cameraAlt)}" draggable="false"></button>
      <div class="phone-flash" aria-hidden="true"></div>
    </div>
  </dialog>
  <div class="cursor-ring" aria-hidden="true"></div>
  <main id="main" tabindex="-1" class="${isJournal ? 'journal-main' : route ? 'reactor-stage' : 'home-sheet'} ${route === 'about' ? 'about-stage' : route ? 'reading-stage' : ''}">${isJournal || !route ? '' : reactorBackdrop()}${render(root)}</main>${isJournal ? `
  <section class="journal-signup" aria-labelledby="signup-title"><div><img src="${asset(root,paper.masthead)}" alt="${html(paper.alt)}"><h2 id="signup-title">${html(paper.signupTitle)}</h2><p>${html(paper.signupCopy)}</p></div><div>${paper.form && paper.account ? `<div class="ml-embedded" data-form="${html(paper.form)}" data-account="${html(paper.account)}"></div>` : ''}<p class="signup-help"><a href="${html(paper.signupUrl)}">Open signup form</a> · Confirm by email. Unsubscribe anytime.</p></div></section>` : ''}
  <footer class="footer dark">
    <div class="wrap footer-inner">
      <div class="footer-id"><a class="footer-name" href="${pageUrl(root)}">${name}</a><p>${html(settings.footerRole)} · ${html(settings.location)}</p><p data-visit-count hidden></p></div>
      ${settings.socials?.length ? (route ? `<div><p class="eyebrow">${html(copy.socialLabel)}</p>${socialLinks()}</div>` : `<div class="wallet-socials"><p class="eyebrow">${html(copy.socialLabel)}</p><nav aria-label="Social profiles">${socialLinks(true)}</nav></div>`) : ''}
      ${route ? '' : '<div class="grace"><b>✦</b><span></span>' + html(settings.grace) + '<br>' + html(settings.clarity) + '</div>'}<div${route ? '' : ' class="footer-contact"'}><p class="eyebrow">${html(copy.contactHeading)}</p><a href="mailto:${email}">${html(copy.emailLabel)} ${arrow()}</a><a href="${pageUrl(root, 'contact')}">${html(copy.contactLabel)}</a></div>
    </div>
    <div class="wrap footer-base"><span>© ${new Date().getFullYear()} ${display}</span><span>${html(copy.credit)}</span><button class="motion-toggle" hidden type="button">Pause motion</button><a href="#top">Back to top ${arrow('up')}</a></div>
  </footer>
</body>
</html>
`.replace(/[\t ]+$/gm, ''));
}
