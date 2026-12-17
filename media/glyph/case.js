(() => {
  const base = new URL('.', document.currentScript.src);
  const button = document.querySelector('.glyph [data-toggle]');
  const photo = button.querySelector('img');
  const original = photo.alt;
  button.addEventListener('click', () => {
    const reveal = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(reveal));
    photo.src = new URL(reveal ? 'revealed.webp' : 'tapes.webp', base);
    photo.alt = reveal ? 'The definition of a backlink and an example are visible.' : original;
    button.querySelector('span').textContent = reveal ? 'Cover the answers' : 'Reveal the answers';
  });

  const gallery = document.querySelector('.g-studio');
  const tabs = gallery.querySelectorAll('[data-view]');
  const img = gallery.querySelector('img');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
    img.src = gallery.querySelector('a').href = new URL(tab.dataset.view + '.webp', base);
    img.alt = gallery.querySelector('figcaption').textContent = tab.dataset.caption;
  }));

  const link = document.querySelector('[data-installer]');
  const platform = navigator.userAgentData?.platform || navigator.platform;
  if (/^Win/i.test(platform) && !/Phone|ARM|Android/i.test(navigator.userAgent)) {
    link.hidden = false;
    document.querySelector('[data-platform]').hidden = true;
  }
})();
