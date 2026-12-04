import { coverView, customPage } from './editorial-views.mjs';
import { escape, newest, portfolioSelection, portfolioViews } from './portfolio-views.mjs';

const root = new URL('../../', location.href);
const baseline = await fetch(new URL('content/portfolio.json', root), { cache: 'no-cache' })
  .then((response) => {
    if (!response.ok) throw Error('Published portfolio unavailable');
    return response.json();
  })
  .catch(() => null);
function previewFrame(markup) {
  return h(
    'div',
    {},
    h('link', { rel: 'stylesheet', href: new URL('site.css', root).href }),
    h('link', { rel: 'stylesheet', href: new URL('admin/editor/preview.css', root).href }),
    h('div', { className: 'portfolio-preview', dangerouslySetInnerHTML: { __html: markup } }),
  );
}
function portfolioPreview(collection, { entry, getAsset }) {
  const draft = { ...entry.get('data').toJS(), slug: entry.get('slug') || 'new-entry' };
  if (collection === 'projects') draft.category = baseline?.projectCategories?.find(c => c.slug === draft.category)?.title || draft.category;
  const merged = (name) => [
    ...(baseline?.[name] || []).filter((item) => collection !== name || item.slug !== draft.slug),
    ...(collection === name ? [draft] : []),
  ];
  const projects = merged('projects'),
    experiences = merged('experiences');
  const { selected, slides } = portfolioSelection(projects, experiences, baseline?.editorial['overview-layout'].count, baseline?.photos);
  const views = portfolioViews({
    asset: (path) => {
      if (!path || !path.startsWith('/media/')) return '';
      if (path.startsWith('/media/portfolio/')) return getAsset(path)?.url || '';
      return new URL(path.slice(1).split('/').map(encodeURIComponent).join('/'), root).href;
    },
    page: (route) => new URL(route + '/index.html', root).href,
    heading: (title, level, id) =>
      `<h${level}${id ? ` id="${escape(id)}"` : ''}>${escape(title)}</h${level}>`,
    groups: baseline?.groups,
    arrow: '<svg class="arrow arrow-out" viewBox="0 0 20 20" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true" focusable="false"><path d="M4 16 16 4M5 4h11v11"/></svg>',
    journalExists: () => true,
    projectExists: (slug) => projects.some((p) => p.slug === slug),
  });
  const isProject = collection === 'projects';
  const feature = isProject && selected.includes(draft) && views.projectGrid([draft], true);
  const ownSlides = slides.filter((slide) => slide.entry === draft);
  const section = (label, markup) =>
    `<section class="preview-part"><h2 class="preview-label">${label}</h2>${markup}</section>`;
  const flatTitle = isProject ? 'Projects page' : 'Experience page';
  return previewFrame(
    section(flatTitle, isProject ? views.projectGrid([draft]) : views.experiencesPage([draft])) +
      section(
        'Overview placement',
        (!baseline ? '<p>Published entries could not be loaded. Placement below is estimated.</p>' : '') +
          (feature || '<p>This entry is outside the current Overview selection.</p>') +
          (ownSlides.length
            ? `<div class="photo-run">${ownSlides.map((slide) => views.slideCard(slide)).join('')}</div>`
            : '<p>This entry contributes no photos to the Photo Archive.</p>'),
      ) +
      (isProject ? section('Project detail page', views.projectCase(draft, null)) : ''),
  );
}
for (const name of ['projects', 'experiences'])
  CMS.registerPreviewTemplate(name, (props) => portfolioPreview(name, props));
CMS.registerPreviewTemplate('site', ({ entry }) => {
  const s = entry.get('data').toJS();
  return previewFrame(`<section class="preview-part"><h2 class="preview-label">Homepage</h2><h1>${escape(s.homeHeadline)}</h1><p>${escape(s.homeBio)}</p><p><i>${escape(s.signature)}</i></p></section>
  <section class="preview-part"><h2 class="preview-label">Overview</h2><p class="eyebrow">${escape(s.location)}</p><h2>${escape(s.headline)}</h2><p>${escape(s.focus)}</p><p>${escape(s.introduction)}</p></section>
  <section class="preview-part"><h2 class="preview-label">About</h2><h2>${escape(s.aboutHeadline)}</h2><p>${escape(s.aboutIntro)}</p>${(s.bio || []).map((p) => `<p>${escape(p)}</p>`).join('')}</section>
  <section class="preview-part"><h2 class="preview-label">Contact and footer</h2><p>${escape(s.footerRole)} · ${escape(s.location)}</p><p>${escape(s.email)}</p><p>${escape(s.phone || s.dial)}</p>${(s.socials || []).map((profile) => `<p>${escape(profile.label)} · ${escape(profile.url)}</p>`).join('')}</section>`);
});

const publishedArticles = await fetch(new URL('content/journal-index.json',root),{cache:'no-store'}).then(r => r.ok ? r.json() : []).catch(() => []);
function previewAsset(path, getAsset) {
  if (!path) return '';
  if (/^\/media\/(uploads|portfolio)\//.test(path)) return getAsset(path)?.url || new URL(path.slice(1),root).href;
  return new URL(path.slice(1),root).href;
}
for (const route of ['overview','about','projects','experience']) {
  CMS.registerPreviewTemplate('cover-' + route, ({entry,getAsset}) => {
    const c = entry.get('data').toJS();
    if (!baseline || !c.title) return h('p',{},'Enter a cover title to preview this page.');
    const markup = coverView(route,c,{settings:baseline.settings,identity:baseline.editorial.identity,asset:p => previewAsset(p,getAsset),script:new URL('media/cover-thoughts.js',root).href});
    const sheet = new URL('site.css',root).href;
    return h('div',{},...[[390,'Phone'],[1100,'Desktop']].map(([width,label]) => h('details',{open:label==='Phone',key:label},
      h('summary',{},label+' crop'),h('div',{style:{overflowX:'auto'}},h('iframe',{title:label+' cover preview',width,height:560,sandbox:'allow-scripts',
      srcDoc:'<!doctype html><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="'+sheet+'"><body class="motion-off">'+markup+'</body>'})))));
  });
}
CMS.registerPreviewTemplate('overview-layout',({entry}) => {
  if (!baseline) return h('p',{},'Published data is unavailable.');
  const layout = entry.get('data').toJS();
  const {selected,slides} = portfolioSelection(baseline.projects,baseline.experiences,layout.count,baseline.photos);
  const article = publishedArticles.find(a => baseline.categories.some(c => c.featured && c.slug === a.categoryId));
  const samples = {shared:'Reusable section',projects:selected.map(p=>p.title).join(' · '), archive:slides.length+' photos', article:article?.title, introduction:baseline.settings.introduction};
  return previewFrame((layout.sections || []).filter(s => s.visible !== false).map(s => '<section><h2>'+escape(s.heading)+'</h2><p>'+escape(samples[s.kind] || 'No qualifying entry')+'</p></section>').join(''));
});
CMS.registerPreviewTemplate('pages',({entry,getAsset}) => {
  const link = (route,label) => ({label,url:new URL(route+'/',root).href});
  const feeds = {projects:[...(baseline?.projects || [])].sort(newest).map(p=>link('projects/'+p.slug,p.title)), articles:publishedArticles.map(p=>link('journal/'+p.slug,p.title)),
    experiences:[...(baseline?.experiences || [])].sort(newest).map(p=>({label:p.title,url:new URL('experience/#experience-'+p.slug,root).href})), certificates:certificatePreview};
  return previewFrame(customPage(entry.get('data').toJS(),{asset:p=>previewAsset(p,getAsset),feeds,sections:baseline?.sections}));
});
const certificatePreview = await fetch(new URL('certifications/records.json',root)).then(r=>r.json()).then(rows=>rows.map(c=>({label:c.title,url:new URL(c.file.slice(1),root).href}))).catch(()=>[]);
CMS.registerPreviewTemplate('owner',({entry})=>h('article',{style:{padding:'1rem',lineHeight:1.6}},h('h2',{},'Maintaining the portfolio'),h('p',{},entry.getIn(['data','guide'])),h('a',{href:'#/collections/settings/entries/status',target:'_top'},'Open publishing status')));

CMS.registerPreviewTemplate('status',({entry})=>{
  const status = entry.get('data').toJS();
  const workflows = 'https://github.com/Bam020205/YohananTimes-Writing/actions/workflows/publish.yml';
  const run = /^https:\/\/github\.com\/Bam020205\/YohananTimes-Writing\/actions\/runs\/\d+$/i.test(status.run) ? status.run : workflows;
  return h('article',{style:{padding:'1rem',lineHeight:1.6}},h('h2',{},status.state),h('p',{},status.updated ? new Date(status.updated).toLocaleString() : 'Waiting for the first publication.'),
    h('p',{},'Live means that the production website returned the content revision from this build. Reopen this record to refresh.'),
    h('p',{},h('a',{href:run,target:'_blank',rel:'noopener'},'Open build details')),h('p',{},h('a',{href:workflows,target:'_blank',rel:'noopener'},'All publishing runs')),h('p',{},h('a',{href:new URL('overview/',root).href,target:'_blank',rel:'noopener'},'View live Overview')));
});
