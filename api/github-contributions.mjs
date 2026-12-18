import { readFileSync } from 'node:fs';

const portfolio = JSON.parse(readFileSync(new URL('../content/portfolio.json', import.meta.url), 'utf8'));
const user = portfolio.editorial['about-layout'].githubUser;
const calendarUrl = 'https://github.com/users/' + encodeURIComponent(user) + '/contributions';

export default {
  async fetch() {
    try {
      const upstream = await fetch(calendarUrl, {
        headers: { Accept: 'text/html', 'Accept-Language': 'en-US' },
        signal: AbortSignal.timeout(5000),
      });
      if (!upstream.ok) throw new Error(`GitHub returned ${upstream.status}`);

      const calendar = await upstream.text();
      const labels = new Map(Array.from(
        calendar.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[\d-]+)"[^>]*>([^<]+)<\/tool-tip>/g),
        ([, id, label]) => [id, label.trim()],
      ));
      const days = [];
      for (const [cell] of calendar.matchAll(/<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
        const date = cell.match(/\bdata-date="([^"]+)"/)?.[1];
        const level = cell.match(/\bdata-level="([0-4])"/)?.[1];
        const id = cell.match(/\bid="([^"]+)"/)?.[1];
        if (level !== undefined && labels.has(id)) days.push([date, Number(level), labels.get(id)]);
      }
      days.sort(([left], [right]) => left.localeCompare(right));
      if (days.length < 350 || days.length > 373 || new Set(days.map(([date]) => date)).size !== days.length) {
        throw new Error('GitHub contribution calendar was incomplete');
      }

      return Response.json({ asOf: days.at(-1)[0], days }, {
        headers: { 'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=60' },
      });
    } catch {
      return Response.json({ error: 'GitHub contribution data is temporarily unavailable' }, {
        status: 502,
        headers: { 'Cache-Control': 'no-store' },
      });
    }
  },
};
