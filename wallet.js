const folder = document.querySelector('.gf-root');
const sheets = folder.querySelector('.gf-files');
const controls = folder.querySelectorAll('[aria-controls="wallet-sections"]');

if (['#fieldwork', '#selected', '#home-event', '#selected-title'].includes(location.hash)) {
  location.replace(document.querySelector('.overview-link').href + location.hash);
}

function setOpen(open) {
  folder.toggleAttribute('data-open', open);
  sheets.inert = !open;
  for (const button of controls) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', (open ? 'Close' : 'Open') + ' portfolio sections');
  }
}

function resizeFolder() {
  folder.style.setProperty('--folder-scale', folder.clientWidth / 340);
}
folder.setAttribute('data-enhanced', '');
resizeFolder();
new ResizeObserver(resizeFolder).observe(folder);
setOpen(false);
for (const button of controls) {
  button.addEventListener('click', event => {
    const opening = !folder.hasAttribute('data-open');
    setOpen(opening);
    if (opening && event.detail === 0) sheets.querySelector('a').focus();
  });
}
document.addEventListener('pointerdown', event => {
  if (folder.hasAttribute('data-open') && !folder.contains(event.target)) setOpen(false);
});
folder.addEventListener('keydown', event => {
  if (event.key === 'Escape' && folder.hasAttribute('data-open')) {
    setOpen(false);
    controls[0].focus();
  }
});
folder.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return;
  const rect = folder.getBoundingClientRect();
  folder.style.setProperty('--gf-px', (event.clientX - rect.left) * 2 / rect.width - 1);
  folder.style.setProperty('--gf-py', (event.clientY - rect.top) * 2 / rect.height - 1);
});
folder.addEventListener('pointerleave', () => {
  folder.style.removeProperty('--gf-px');
  folder.style.removeProperty('--gf-py');
});
