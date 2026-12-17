const views = [
  ['binary', 'Workspace', 'A binary search walkthrough with syntax highlighting and a handwritten reminder.'],
  ['draw', 'Smart Shapes', 'Draw a shape and hold the pen still at the end. A confident match turns the stroke into editable geometry.'],
  ['links', 'Backlinks', 'Link a page by typing [[. Backlinks let me trace an idea to the notes that led me there.'],
  ['graph', 'Graph', 'The Discover Glyph vault as a network of linked pages. I can follow a connection back to the page that explains it.'],
  ['review', 'Review', 'I pick the pages and choose active recall, an exam or a spaced repetition session.'],
  ['progress', 'Mastery', 'Illustrative ratings in the Discover vault show how Glyph separates topics due for review from ones I remember.'],
  ['light', 'Light', 'The same binary search exercise on white paper.'],
  ['dark', 'Dark', 'The editor in dark mode with syntax colors adjusted for contrast.'],
  ['welcome', 'Discover', 'The included starter vault opens with a short exercise in writing, covering and recalling.']
];

const engineering = [
  ['Desktop and storage', 'React and TypeScript run inside a Tauri 2 webview. The editor sends a revision with each save. Rust handles local SQLite writes and stores review events separately, so rating a tape doesn’t require rewriting the page. Older documents go through versioned upgrades. I keep recovery drafts for edits that haven’t made it into a saved revision yet.'],
  ['Ink and shape recognition', 'Pointer samples arrive more often in some parts of a stroke than others. I resample the path at equal distances before fitting shapes. For polygons, the recognizer compares fits with three through eight corners. That keeps a slow turn or a pause from giving one corner too much weight.'],
  ['Text, coordinates and tape', 'TipTap stores rich text inside movable frames. Pointer positions are converted from screen pixels into page coordinates so the ink and masks stay aligned as I zoom. A separate tape layer can cover text, ink or a picture. An anchored tape follows its target. Revealing it changes the overlay and leaves the object underneath intact.'],
  ['Links and layout', 'A page link has a source and a destination. I can use the incoming links for a backlinks list and the same relationships for a Cytoscape.js graph. Layout calculations run in a worker so the editor can keep responding while it positions the nodes.'],
  ['Scheduling and mastery', 'Each tape has its own history, with a separate schedule for reverse review. Again schedules ten minutes. Hard halves the interval within a six-to-24-hour range. Good doubles it with a one-day minimum. Easy triples it with a three-day minimum. The interval tops out at a year. An early success can’t push a successful card’s due date forward. Mastery takes two successful recalls at least a day apart without a lapse, and the next review must still be in the future.'],
  ['The standalone file', 'Glyph renders long pages in bounded strips and embeds the images in the HTML. It saves tape geometry and link targets separately so the embedded reader can respond to clicks offline. Covering an answer is a study aid. Anyone with the file can reveal it.']
];

export function glyphCase(root, back) {
  const dir = root + 'media/glyph/';
  return `<article class="glyph">
    <div class="g-paper"><div class="g-wrap">
      <a class="g-back" href="${back}">← All projects</a>
      <div class="g-hero">
        <div>
          <h1><img src="${dir}symbol-256.png" alt=""><img src="${dir}wordmark.svg" alt="Glyph"></h1>
          <p class="g-title">Cover the answer.<br><i>Keep the context.</i></p>
          <p class="g-intro">An offline Windows notebook for writing, connecting ideas and testing yourself right on the page.</p>
          <div class="g-actions"><a class="g-cta" href="#download"><svg aria-hidden="true" viewBox="0 0 16 16"><path fill="currentColor" d="M0 0h7v7H0zM9 0h7v7H9zM0 9h7v7H0zM9 9h7v7H9z"/></svg>Get Glyph</a>
          <a href="${dir}try.html" target="_blank" rel="noopener">Try a notebook <svg class="arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 16 4M5 4h11v11"/></svg></a></div>
          <small>v0.21.2 · Windows x64 · 296 MiB</small>
        </div>
        <figure class="g-demo">
          <button type="button" aria-pressed="false" data-toggle><img src="${dir}tapes.webp" width="1742" height="1170" fetchpriority="high" alt="Two answers hidden under patterned tapes in Glyph"><span>Reveal the answers</span></button>
        </figure>
      </div>
    </div></div>
    <section class="g-wrap g-section g-split">
      <div><small>01 / Motivation</small><h2>I knew what I wanted to review.</h2></div>
      <div><p>When I studied with Gizmo, I’d get questions about details I barely cared about. The question I actually wanted to answer was usually already in my notes. I just needed a way to stop myself from reading the next line.</p>
      <p>That’s what I liked about the tape in Goodnotes. I could hide one line of an explanation and still see my diagram, the example and the question above it. I wanted that on OneNote’s expanding page, with the freedom to start writing wherever I clicked.</p>
      <p>Obsidian gave me another piece of the puzzle. I wanted to follow the connections between ideas, then see which ones I could still explain a few days later. That’s why Glyph has both a knowledge graph and a review history.</p></div>
    </section>
    <section class="g-studio dark"><div class="g-wrap g-section">
      <small>02 / Inside Glyph</small><h2>From notes to recall</h2>
      <div class="g-tabs">${views.map(([id,label,caption],i)=>`<button type="button" data-view="${id}" data-caption="${caption}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
      <figure><a href="${dir}binary.webp" target="_blank" rel="noopener"><img loading="lazy" src="${dir}binary.webp" alt="${views[0][2]}" width="1742" height="1170"></a><figcaption aria-live="polite">${views[0][2]}</figcaption></figure>
      <p>I borrowed the draw-and-hold gesture from Procreate and took cues from Apple Notes for freehand ink. Word and Google Docs influenced the paper workspace. The rounded controls and type hierarchy came from looking at macOS Font Book.</p>
    </div></section>
    <section class="g-wrap g-section g-split"><div><small>03 / Interactive HTML</small><h2>One file for a classmate.</h2></div>
    <div><p>I wanted to send someone a study page without asking them to install my app. A screenshot would give the answers away. A PDF with the tapes left on would hide them for good.</p>
    <p>Glyph exports a single HTML file you can open offline. Try the binary search exercise. Trace the loop, predict the index, then tap the tape to check your answer.</p>
    <a class="g-cta" href="${dir}binary-search.html" target="_blank" rel="noopener">Try binary search</a></div></section>
    <section class="g-wrap g-section g-split"><div><small>04 / Engineering</small><h2>Under the hood</h2></div>
      <div>${engineering.map(([title,body])=>`<details><summary>${title}</summary><p>${body}</p></details>`).join('')}</div>
    </section>
    <section class="g-paper" id="download"><div class="g-wrap g-section g-split">
      <div><small>05 / Test release · v0.21.2</small><h2>Get Glyph</h2><p>Windows x64 · 296 MiB</p>
      <a class="g-cta" data-installer hidden href="https://github.com/Bam020205/YOHANAN/releases/download/glyph-v0.21.2/Glyph-0.21.2-x64-Setup.exe">Download for Windows</a>
      <p data-platform>Available for Windows x64 only.</p></div>
      <div><p>This test build is unsigned. Windows may display a publisher warning. Verify the <a href="${dir}Glyph-0.21.2-x64-Setup.exe.sha256" download>SHA-256 checksum</a> before running setup. If you’re upgrading, close Glyph and back up your full library first. Older versions may be unable to open upgraded vaults.</p>
      <p>Run the installer and follow the prompts. Setup includes the offline WebView2 installer. Open Discover Glyph to try the sample notes.</p>
      <a href="https://github.com/Bam020205/YOHANAN/releases/tag/glyph-v0.21.2">View release notes on GitHub</a></div>
    </div></section>
  </article>`;
}
