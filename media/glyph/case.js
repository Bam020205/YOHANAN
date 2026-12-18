(() => {
  const button = document.querySelector('.glyph [data-toggle]');
  const photo = button.querySelector('img');
  const original = photo.alt;
  const covered = photo.src;
  button.addEventListener('click', () => {
    const reveal = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(reveal));
    photo.src = reveal ? button.dataset.revealed : covered;
    photo.alt = reveal ? button.dataset.alt : original;
    button.querySelector('span').textContent = reveal ? 'Cover the answers' : 'Reveal the answers';
  });

  const gallery = document.querySelector('.g-studio');
  const tabs = gallery.querySelectorAll('[data-view]');
  const img = gallery.querySelector('img');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
    img.src = gallery.querySelector('a').href = tab.dataset.view;
    img.alt = gallery.querySelector('figcaption').textContent = tab.dataset.caption;
  }));

  const link = document.querySelector('[data-installer]');
  const platform = navigator.userAgentData?.platform || navigator.platform;
  if (/^Win/i.test(platform) && !/Phone|ARM|Android/i.test(navigator.userAgent)) {
    link.hidden = false;
    document.querySelector('[data-platform]').hidden = true;
  }
})();
