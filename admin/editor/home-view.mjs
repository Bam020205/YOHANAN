import { escape } from './portfolio-views.mjs';

const symbols = {
  "code": "m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-3 16",
  "database": "M3 6a9 3 0 1 0 18 0 9 3 0 1 0-18 0m0 0v12c0 4 18 4 18 0V6M3 12c0 4 18 4 18 0",
  "robot": "M4 8h16v12H4zM12 8V4m-4 9h1m6 0h1m-7 4h6",
  "people": "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4m-3-12a4 4 0 0 1 0 8M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z"
};

export function headline(line) {
  const [first, ...rest] = Array.from(line || '');
  return '<span><i>' + escape(first || '') + '</i>' + escape(rest.join('')) + '</span>';
}

export function biography(settings) {
  const highlights = (settings.interests || []).map(({prefix, icon, label, suffix}) => {
    const path = Object.hasOwn(symbols, icon) ? symbols[icon] : '';
    const svg = path ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>' : '';
    return (prefix ? escape(prefix) + ' ' : '') + '<span class="interest">' + svg + escape(label) + '</span>' + escape(suffix || '');
  });
  return [escape(settings.homeBio), highlights.join('\n          ')].filter(Boolean).join(' ');
}
