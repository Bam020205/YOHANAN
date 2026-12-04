import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { FrostedFolderLookbook } from './FrostedFolder';

const fallback = document.querySelector<HTMLElement>('.archive-fallback')!;
const photos = [...fallback.querySelectorAll('a')].map((link, index) => ({
  image: link.querySelector('img')!.src,
  alt: link.querySelector('img')!.alt,
  title: link.textContent!.trim(),
  href: link.href,
  fit: link.dataset.fit,
  code: 'Print ' + String(index + 1).padStart(2, '0')
}));
const stage = document.querySelector<HTMLElement>('#archive-stage')!;
const header = stage.closest('section')!.querySelector('header')!;
const pageCount = Math.ceil(photos.length / 4);

function PhotoArchive() {
  const [page, setPage] = React.useState(0);
  const [open, setOpen] = React.useState(false);
  React.useLayoutEffect(() => { fallback.hidden = true; }, []);
  const sheets = React.useMemo(() => photos.slice(page * 4, page * 4 + 4), [page]);
  return <>
    <FrostedFolderLookbook key={page} title={header.querySelector("h2")!.textContent!} subtitle={header.querySelector("span")!.textContent!}
      line={stage.dataset.author} footer="Photographs" wordmark={stage.dataset.mark?.toUpperCase()} tint="#a7b1b4"
      background="#171818" height="var(--archive-height)" sheets={sheets}
      defaultOpen={open} onOpenChange={setOpen} openLabel="Open photo folder" closeLabel="Close photo folder" />
    {open && pageCount > 1 && <div className="archive-pages">
      <button type="button" disabled={!page} onClick={() => setPage(page - 1)}>Previous prints</button>
      <span aria-live="polite">{page + 1} / {pageCount}</span>
      <button type="button" disabled={page + 1 === pageCount} onClick={() => setPage(page + 1)}>Next prints</button>
    </div>}
  </>;
}
createRoot(document.getElementById('archive-stage')!).render(<PhotoArchive />);
