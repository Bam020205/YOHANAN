import { build as bundle } from 'esbuild';
import { glassWallet } from './glass-wallet.mjs';
import { escape as html, newest, portfolioSelection, portfolioViews } from './admin/editor/portfolio-views.mjs';
import { entries, journalPages, campusFeature } from './journal.mjs';
import { buildStoryCards } from './scripts/build-story-cards.mjs';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reactorBackdrop } from './reactor.mjs';
import { blurHeading } from './headings.mjs';
import { socialIcon } from './social-icons.mjs';

const name = 'Abram John R. Seneca';
await bundle({
  entryPoints: ['scripts/photo-archive.tsx'], outfile: 'media/photo-archive.js',
  bundle: true, minify: true, define: {'process.env.NODE_ENV': '"production"'}
});
await buildStoryCards(entries);
const journalURL = 'https://abramseneca.vercel.app/journal/';
const feedItems = entries.map(entry => {
  const url = journalURL + entry.slug + '/';
  return `<item><title>${html(entry.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(entry.stamp).toUTCString()}</pubDate><category>${html(entry.category)}</category><description>${html(entry.storyExcerpt)}</description></item>`;
});
writeFileSync(new URL('./journal/feed.xml', import.meta.url),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Yohanan Times</title><link>${journalURL}</link><description>Journal entries by Abram Seneca</description>${feedItems.join('\n')}</channel></rss>\n`);
const records = JSON.parse(readFileSync(new URL('./content/portfolio.json', import.meta.url), 'utf8'));
const { settings, experiences } = records;
const { categories: toolCategories = [] } = JSON.parse(
  readFileSync(new URL('./content/tools.json', import.meta.url), 'utf8')
);
const projects = [...records.projects].sort(newest);
const { selected, slides } = portfolioSelection(projects, experiences);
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
const nav = [['', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['experience', 'Experience'], ['certifications', 'Certifications'], ['journal', 'Journal'], ['contact', 'Contact']];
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
    arrow: arrow(),
    journalExists: slug => journalRoutes.has('journal/' + slug),
    projectExists: slug => projects.some(project => project.slug === slug),
  });
}

function rows(items) {
  return `<dl class="entries">${items.map(([tag, title, detail]) => `
    <div class="entry reveal"><dt><span class="eyebrow">${tag}</span><strong>${title}</strong></dt><dd>${detail}</dd></div>`).join('')}</dl>`;
}

const certs = JSON.parse(readFileSync(new URL('./certifications/records.json', import.meta.url), 'utf8'));
function credentials(root) {
  const known = ['DataCamp', 'Project Tuklas Teknolohiya', 'Zuitt', 'CyberPH'];
  const issuers = [...new Set([...known.filter(name => certs.some(cert => cert.issuer === name)), ...certs.map(cert => cert.issuer)])];
  const anchor = issuer => encodeURIComponent(issuer.toLowerCase().replaceAll(' ', '-'));
  const asset = path => html(root + encodePath(path.slice(1)));
  return `<div class="credential-index">
    <nav aria-label="Certificate issuers"><p class="eyebrow">Issuers</p>${issuers.map(issuer => `<a href="#${encodeURIComponent(anchor(issuer))}">${html(issuer)}</a>`).join('')}</nav>
    <div>${issuers.map(issuer => `<section class="issuer" id="${anchor(issuer)}">${blurHeading(issuer, { level: 2 })}<ul class="cert-list">${certs.filter(cert => cert.issuer === issuer).map(cert => {
      const src = asset(cert.file);
      const fullDate = cert.date.length === 10;
      const date = new Date((fullDate ? cert.date : cert.date + '-01') + 'T00:00:00Z').toLocaleDateString('en-US', { month: 'short', year: 'numeric', day: fullDate ? 'numeric' : undefined, timeZone: 'UTC' });
      return `<li class="credential"><a class="cert-image" href="${src}" aria-label="View ${html(cert.title)} certificate"><img src="${asset(cert.thumbnail || cert.file)}" alt="" loading="lazy"></a>
        <div><p class="eyebrow">${date}</p>${blurHeading(cert.title)}<p>${html(cert.type)}</p>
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

const pages = [
  ...journalPages,
  ['', name, 'Open a portfolio card to explore Abram Seneca’s work, experience, and credentials.', (root) => {
    const sections = nav.filter(([path]) => path);
    return `<section class="wallet-landing" aria-labelledby="wallet-title">
      <header class="wallet-heading">
        <div class="name-intro" id="name-intro">
          <canvas aria-hidden="true"></canvas><p id="intro-word">YOHANAN</p>
          <p id="intro-meaning">Hebrew given name meaning “YHWH is gracious”</p>
        </div>
        <p class="eyebrow wallet-byline"><img src="${root}media/portraits/headshot.webp" alt="" width="48" height="48">Abram Seneca</p>
        ${blurHeading(settings.homeHeadline, { level: 1, id: 'wallet-title' })}
        <p class="wallet-intro">${html(settings.homeBio)}</p>
        ${settings.signature ? `<p class="wallet-signature">${html(settings.signature)}</p>` : ''}
        <a class="overview-link" href="${pageUrl(root,'overview')}">View portfolio overview ${arrow()}</a>
      </header>
      ${glassWallet(sections, root, pageUrl)}
    </section>`;
  }],
  ['overview', 'Portfolio overview', 'Computer Science student at Cavite State University. Explore selected robotics and software projects.', (root) => `
    <header class="portrait-cover cover-overview">
      <div class="cover-meta"><span>Portfolio overview</span><span>${html(settings.location)}</span></div>
      <h1 class="cover-title"><span>Abram</span> <span>Seneca</span></h1>
      <p class="cover-sentence">I learn by making things.</p>
      <div class="cover-thoughts" aria-hidden="true">
        <span>saan tayo magsisimula?</span>
        <span>may mapa ba ’to?</span>
        <span>pindot muna, basa later</span>
        <span>uy, may robot dito</span>
        <span>Java muna, kape mamaya</span>
        <span>side quest ulit?</span>
        <span>teka, akin pala ’to</span>
        <span>may journal din?!</span>
        <span>isang scroll pa</span>
        <span>dito pala ’yon!</span>
      </div>
      <script defer src="${root}media/cover-thoughts.js"></script>
      <img class="cover-subject" src="${root}media/portraits/overview.webp" alt="Abram wearing his Faith Over Fear shirt" fetchpriority="high">
      <p class="cover-caption">${html(settings.headline)}<em>${html(settings.signature || '')}</em></p><a class="cover-link" href="${selected.length ? '#selected' : pageUrl(root,'projects')}">Explore my work ${arrow('down-right')}</a>
    </header>
    ${editorialIntro('Portfolio overview', settings.focus, settings.introduction)}
    ${slides.length ? `<section class="photo-archive" aria-labelledby="archive-title"><header><h2 id="archive-title">Photo archive</h2><span>Campus &amp; community</span></header>
      <div class="archive-fallback">${slides.map(slide => views(root).slideCard(slide)).join('')}</div>
      <div id="archive-stage"></div><script src="${root}media/photo-archive.js" defer></script></section>` : ''}
    ${selected.length ? `<section class="section wrap" id="selected" aria-labelledby="selected-title">
      ${blurHeading('Selected projects', { level: 2, id: 'selected-title' })}${views(root).projectGrid(selected, true)}
    </section>` : ''}
    ${campusFeature(root, entries)}`],
  ['about', 'About', 'Education, interests, and skills.', (root) => `
    <header class="portrait-cover cover-about">
      <div class="cover-meta"><span>About</span><span>Philippines</span></div>
      <h1 class="cover-title">About</h1>
      <p class="cover-sentence">I stay curious.</p>
      <div class="cover-thoughts" aria-hidden="true">
        <span>tanong lang…</span>
        <span>paano kaya ’yun?</span>
        <span>wait, bakit nga ba?</span>
        <span>last tanong na</span>
        <span>may follow-up pala</span>
        <span>ako rin nagtataka</span>
        <span>teka, i-search ko</span>
        <span>may bago akong rabbit hole</span>
        <span>ahh, kaya pala</span>
        <span>isa pa nga</span>
      </div>
      <script defer src="${root}media/cover-thoughts.js"></script>
      <img class="cover-subject" src="${root}media/portraits/about.webp" alt="Abram smiling in profile" fetchpriority="high">
      <p class="cover-caption">Abram John R. Seneca<em>${html(settings.aboutHeadline)}</em></p>
    </header>
    ${editorialIntro('About', 'Interests & skills', settings.bio[0] || settings.aboutHeadline)}
    <section class="section editorial-content dark">
      <div class="wrap bio">
      <div>
        ${blurHeading('Education', { level: 2 })}
        ${rows([['2026–2030 expected', 'Cavite State University · Indang (Main)', 'Bachelor of Science in Computer Science'], ['Senior high school', 'Cavite Science Integrated School–RSHS', '']])}
      </div><div>
        ${blurHeading('Interests & skills', { level: 2 })}
        ${settings.bio.slice(1).map(paragraph => `<p>${html(paragraph)}</p>`).join('')}
      </div>
      </div>
    </section>
    ${toolCategories.some(category => category.tools.length) ? `<section class="section tools-section dark" aria-labelledby="tools-title">
      <div class="wrap tools-panel">
        ${blurHeading('Tools I use', { level: 2, id: 'tools-title' })}
        ${toolCategories.filter(category => category.tools.length).map(category => `<div class="tools-row">
          <h3>${html(category.label)}</h3>
          <ul>${category.tools.map(tool => `<li>${tool.icon ? `<img src="${root}${encodePath(tool.icon.slice(1))}" alt="" width="26" height="26" loading="lazy">` : ''}<span>${html(tool.name)}</span></li>`).join('')}</ul>
        </div>`).join('')}
      </div>
    </section>` : ''}`],
  ['projects', 'Projects', 'Selected projects and case studies.', (root) => `
    <header class="portrait-cover cover-projects">
      <div class="cover-meta"><span>Selected work</span><span>Abram Seneca</span></div>
      <h1 class="cover-title">Projects</h1>
      <p class="cover-sentence">I build what I wish I had.</p>
      <div class="cover-thoughts" aria-hidden="true">
        <span>ano sunod gagawin ko</span>
        <span>hala gusto ko niyan</span>
        <span>try ko nga gawin</span>
        <span>ubos na usage ko</span>
        <span>i learned something new!</span>
        <span>teka, gumana?</span>
        <span>isang feature lang, promise</span>
        <span>bukas na ’yung CSS</span>
        <span>sino nagsulat nito? ako pala</span>
        <span>okay, last commit na talaga</span>
      </div>
      <script defer src="${root}media/cover-thoughts.js"></script>
      <img class="cover-subject" src="${root}media/portraits/projects.webp" alt="Abram wearing a jacket and holding up a peace sign" fetchpriority="high">
      <p class="cover-caption">Java applications, databases &amp; robotics.</p>
    </header>
    ${editorialIntro('Projects', 'Software & robotics', 'I built an inventory manager for a sari-sari store, programmed a robot for a science fair, and worked with a team on a check-in app.')}
    <section class="section editorial-content dark project-index" aria-label="Project index"><div class="project-rail"><div class="wrap">${projects.length ? views(root).projectGrid(projects) : '<p>Projects will appear here.</p>'}</div></div></section>`],
  ...projects.map((project, index) => [`projects/${project.slug}`, project.title, project.intro,
    root => views(root).projectCase(project, projects.length > 1 ? projects[(index + 1) % projects.length] : null)]),
  ['experience', 'Experience', 'Student organizations, volunteering, training, and academic achievements.', (root) => `
    <header class="portrait-cover cover-experience">
      <div class="cover-meta"><span>Campus &amp; community</span><span>Abram Seneca</span></div>
      <h1 class="cover-title">Experience</h1>
      <p class="cover-sentence">I learn by showing up.</p>
      <div class="cover-thoughts" aria-hidden="true">
        <span>dito ba ang pila?</span>
        <span>uy, may kakilala ako</span>
        <span>saan ang registration?</span>
        <span>picture muna tayo</span>
        <span>naka-on ba ’yung mic?</span>
        <span>isa pa, may nakapikit</span>
        <span>ako na sa camera</span>
        <span>may group photo pa!</span>
        <span>teka, nasaan ang ID ko?</span>
        <span>kita-kits ulit!</span>
      </div>
      <script defer src="${root}media/cover-thoughts.js"></script>
      <img class="cover-subject" src="${root}media/portraits/experience.webp" alt="Abram adjusting his glasses and holding a tablet" fetchpriority="high">
      <p class="cover-caption">Student organizations, volunteering, and learning beyond the classroom.</p>
    </header>
    ${editorialIntro('Experience', 'Campus & community', 'Sometimes I show up with a camera. Other times I’m there to keep records, meet another student, or learn something I can bring back to a project.')}
    <div class="editorial-content dark experience-groups">${experiences.length ? views(root).experiencesPage(experiences) : '<p class="wrap section">Experience updates will appear here.</p>'}</div>`],
  ['certifications', 'Certifications', 'Course accomplishments and certificates of attendance and participation.', (root) => `
    ${heading('Coursework &amp; participation', 'Certifications', 'Course accomplishments, workshop attendance, and event participation.')}
    <section class="section light-section" aria-label="Credentials"><div class="wrap">
      ${credentials(root)}
    </div></section>`],
  ['contact', 'Contact', 'Email, phone, and social profiles for Abram Seneca.', () => `
    <header class="page-head wrap">${blurHeading('Contact', { level: 1 })}<p class="lede entrance">${html(settings.location)}</p></header>
    <div class="light-section"><div class="wrap contact-grid section">
      <section aria-label="Contact details">
        <div class="contact-line">
          <p class="eyebrow">Email</p>
          <a class="email-link" href="mailto:${email}">${email}</a>
          <button class="copy-button" type="button" data-copy="${email}" hidden>Copy email</button>
          <span class="copy-status" role="status"></span>
        </div>
        ${settings.phone || settings.dial ? `<div class="contact-line"><p class="eyebrow">Phone</p>${settings.dial ? `<a href="tel:${html(settings.dial)}">${html(settings.phone || settings.dial)}</a>` : html(settings.phone)}</div>` : ''}
        ${settings.socials?.length ? `<div class="contact-line"><p class="eyebrow">Social profiles</p>${socialLinks()}</div>` : ''}
      </section>
      <section class="compose" hidden aria-labelledby="compose-title">
        ${blurHeading('Draft an email', { level: 2, id: 'compose-title' })}
        <form data-recipient="${email}">
          <label>Your name <input name="name" autocomplete="name" required></label>
          <label>Your email <input name="email" type="email" autocomplete="email" required></label>
          <label>Subject <input name="subject" required></label>
          <label>Message <textarea name="message" rows="4" required></textarea></label>
          <button class="button" type="submit">Open in email app</button>
        </form>
      </section>
    </div></div>`],
];

for (const [route, title, description, render, story] of pages) {
  const isJournal = route === 'journal' || route.startsWith('journal/');
  const project = projects.find(item => route === 'projects/' + item.slug);
  const share = story || project;
  const origin = 'https://abramseneca.vercel.app';
  // Journal excerpts already contain escaped text from the article renderer.
  const shareDescription = story?.excerpt ? story.excerpt.replaceAll('"', '&quot;') : html(description);
  const root = route ? '../'.repeat(route.split('/').length) : './';
  const navLinks = [nav[0], ['overview', 'Overview'], ...nav.slice(1)].map(([path, label]) => {
    const active = path === route || (path && route.startsWith(`${path}/`));
    const current = active ? ` aria-current="${path === route ? 'page' : 'location'}"` : '';
    return `<a href="${pageUrl(root, path)}"${current}><span class="app-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${icons[label]}"/></svg></span>${label}</a>`;
  }).join('');
  const output = fileURLToPath(new URL(`./${route ? `${route}/` : ''}index.html`, import.meta.url));
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${html(description)}">
  <meta name="theme-color" content="#ffffff">${route === '' ? `
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://abramseneca.vercel.app/">
  <meta property="og:title" content="Abram Seneca | Portfolio">
  <meta property="og:description" content="Explore my projects, photography, and writing in Yohanan Times.">
  <meta property="og:image" content="https://abramseneca.vercel.app/media/yohanan-the-good-apple.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1734">
  <meta property="og:image:height" content="907">
  <meta property="og:image:alt" content="yohanan - the good apple beside a black wallet with a silver as monogram on a white studio background.">` : share ? `
  <meta property="og:type" content="${story ? 'article' : 'website'}">
  <meta property="og:title" content="${html(title)}">
  <meta property="og:description" content="${shareDescription}">
  <meta property="og:url" content="${origin}/${route}/">
  <meta property="og:image" content="${origin}${html(encodePath(share.cover))}">
  <meta property="og:image:alt" content="${html(share.alt)}">
  <meta name="twitter:card" content="summary_large_image">` : ''}
  <title>${route ? `${title.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')} | ${name}` : name}</title>
  <link rel="stylesheet" href="${root}site.css">
  <link rel="stylesheet" href="${root}headings.css">${route === '' ? `
  <link rel="stylesheet" href="${root}wallet.css">
  <link rel="stylesheet" href="${root}media/intro/intro.css">
  <script src="${root}media/intro/intro.js" defer></script>
  <script src="${root}wallet.js" defer></script>` : ''}${route === '' || route === 'about' ? `
  <link rel="preload" href="${root}media/fonts/jetbrains-mono-latin.woff2" as="font" type="font/woff2" crossorigin>` : ''}
  ${isJournal ? `<link rel="stylesheet" href="${root}journal.css"><link rel="alternate" type="application/rss+xml" title="Yohanan Times" href="${root}journal/feed.xml"><script defer src="${root}journal/signup.js"></script>` : `<link rel="stylesheet" href="${root}reactor.css">`}
  ${story ? `<script src="${root}journal/share.js" defer></script>` : ''}<script src="${root}site.js" defer></script>
  <script src="${root}visits.js" defer></script>
</head>
<body id="top" class="${route === 'overview' ? 'front-page' : ['about', 'projects', 'experience'].includes(route) ? 'interior editorial-page' : route ? 'interior' : 'wallet-page'}">
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead wrap">
    <a class="brand" href="${pageUrl(root)}" aria-label="${name}, home">as</a>
    <nav class="desktop-nav" aria-label="Main navigation">${navLinks}</nav>
    <button class="menu-toggle" type="button" aria-haspopup="dialog" aria-controls="menu" aria-expanded="false" hidden><svg width="15" height="19" viewBox="0 0 16 21" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2" y="1" width="12" height="19" rx="3.4"/><path d="M6 3.6h4m-3.7 14h3.4" stroke-linecap="round"/></svg>Menu</button>
  </header>
  <dialog id="menu" aria-label="Portfolio phone">
    <div class="phone-screen" data-view="lock">
      <div class="phone-wallpaper" aria-hidden="true"></div>
      <div class="phone-status"><span aria-hidden="true">Abram Seneca</span><i class="phone-island" aria-hidden="true"></i>
        <button type="button" class="phone-close" aria-label="Close phone" autofocus><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10m0-10L7 17"/></svg></button>
      </div>
      <div class="phone-lock">
        <div class="phone-wallpaper" aria-hidden="true"></div>
        <div class="phone-clock"><span class="phone-date"></span><time class="phone-time"></time></div>
        <div class="phone-actions">
          <button type="button" class="glass-key flashlight" aria-label="Dark phone theme" aria-pressed="false" title="Switch phone theme"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v3H7zM8 8h8l-2 4v8a2 2 0 0 1-4 0v-8z"/><circle cx="12" cy="15" r=".85"/></svg></button>
          <button type="button" class="glass-key camera" aria-label="Open camera preview" title="Open camera preview"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13" r="3.2"/></svg></button>
        </div>
      </div>
      <div class="phone-apps" hidden><h2>Portfolio</h2><nav aria-label="Portfolio apps">${navLinks}</nav></div>
      <button class="phone-home" type="button"><span>Open menu</span><i aria-hidden="true"></i></button>
      <button type="button" class="phone-memory" aria-label="Camera preview. Return to lock screen" hidden><img data-src="${root}media/phone-camera-preview.jpg" alt="Camera view of a sunset together on the boat" draggable="false"></button>
      <div class="phone-flash" aria-hidden="true"></div>
    </div>
  </dialog>
  <div class="cursor-ring" aria-hidden="true"></div>
  <main id="main" tabindex="-1" class="${isJournal ? 'journal-main' : 'reactor-stage'} ${route === 'about' ? 'about-stage' : route ? 'reading-stage' : ''}">${isJournal ? '' : reactorBackdrop()}${render(root)}</main>${isJournal ? `
  <section class="journal-signup" aria-labelledby="signup-title"><div><img src="${root}media/yohanan-times.svg" alt="Yohanan Times"><h2 id="signup-title">New entries by email</h2><p>Get an email when I publish a new Journal entry.</p></div><div><div class="ml-embedded" data-form="OZq8Mo"></div><p class="signup-help"><a href="https://preview.mailerlite.io/forms/2828234/205261380672029731/share">Open signup form</a> · Confirm by email. Unsubscribe anytime.</p></div></section>` : ''}
  <footer class="footer dark">
    <div class="wrap footer-inner">
      <div class="footer-id"><a class="footer-name" href="${pageUrl(root)}">${name}</a><p>${html(settings.footerRole)} · ${html(settings.location)}</p><p data-visit-count hidden></p></div>
      ${settings.socials?.length ? (route ? `<div><p class="eyebrow">Socials</p>${socialLinks()}</div>` : `<div class="wallet-socials"><p class="eyebrow">Socials</p><nav aria-label="Social profiles">${socialLinks(true)}</nav></div>`) : ''}
      <div><p class="eyebrow">Contact</p><a href="mailto:${email}">Email Abram ${arrow()}</a><a href="${pageUrl(root, 'contact')}">Contact details</a></div>
    </div>
    <div class="wrap footer-base"><span>© 2026 Abram Seneca</span><span>Built with HTML, CSS &amp; JavaScript</span><button class="motion-toggle" hidden type="button">Pause motion</button><a href="#top">Back to top ${arrow('up')}</a></div>
  </footer>
</body>
</html>
`.replace(/[\t ]+$/gm, ''));
}
