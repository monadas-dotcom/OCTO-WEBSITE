import { Cover } from './sections/Cover';
import { WhyOctopus } from './sections/WhyOctopus';
import { Problem } from './sections/Problem';
import { WhatIf } from './sections/WhatIf';
import { Meet } from './sections/Meet';
// import { Picture } from './sections/Picture'; // hidden for now
// import { Jobs } from './sections/Jobs'; // hidden for now
import { Film } from './sections/Film';
import { Face } from './sections/Face';
// import { Languages } from './sections/Languages'; // hidden for now
import { Race } from './sections/Race';
import { Apart } from './sections/Apart';
// import { Next } from './sections/Next'; // hidden for now
import { Outro } from './sections/Outro';
import { useThemeShortcut } from './theme';
import { SoundToggle } from './components/SoundToggle';
import { useEffect, useState } from 'react';

import { sidePages } from './content';
import type { ReactNode } from 'react';

// Side pages: Why an octopus, Why a face and The race live on their own
// pages, reached from links in the footer, so they never interrupt the story.
const sideRender: Record<(typeof sidePages)[number]['hash'], () => ReactNode> = {
  '#why-an-octopus': () => <WhyOctopus all />,
  '#why-a-face': () => <Face />,
  '#the-race': () => <Race />,
};

// The intro deck follows the positioning, top to bottom: the problem (how
// much of the household we handle on our own), the quiet worry, three "what
// if" questions, Octo takes over and introduces himself, the whole household
// picture, the film, what he gets done, languages, where ACKO stands apart,
// where this goes, and peace of mind.
export default function App() {
  // The theme switch is hidden; ⌘D (Ctrl+D) still toggles light and dark.
  useThemeShortcut();
  // Every load starts at the hero: drop a leftover #section from the address
  // (a side page link is kept) and stop the browser restoring the old scroll.
  const [hash, setHash] = useState(() => {
    history.scrollRestoration = 'manual';
    const h = location.hash;
    if (h && !sidePages.some((pg) => pg.hash === h)) {
      history.replaceState(null, '', location.pathname + location.search);
      return '';
    }
    return h;
  });
  useEffect(() => {
    const read = () => setHash(location.hash);
    addEventListener('hashchange', read);
    return () => removeEventListener('hashchange', read);
  }, []);
  const side = sidePages.find((pg) => pg.hash === hash);

  // Land at the top of a side page, at the hero, or back where a link points,
  // a moment after the browser's own smooth jump to the link, so ours wins.
  useEffect(() => {
    const id = setTimeout(() => {
      if (side || !hash) scrollTo({ top: 0, behavior: 'instant' });
      else {
        // Back to the footer, where the side-page links live: the end of the page.
        if (hash === '#talk') scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
        else document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
        // Then clear the address, so a refresh starts at the hero again.
        history.replaceState(null, '', location.pathname + location.search);
      }
    }, 60);
    return () => clearTimeout(id);
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps

  if (side) {
    return (
      <div>
        <main>
          <div className="mx-auto max-w-7xl px-5 pt-8 md:px-8">
            <a href="#talk" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-glass px-5 text-[15px] font-medium text-ink backdrop-blur-md">
              <span aria-hidden>←</span> Back to Octo
            </a>
          </div>
          {sideRender[side.hash]()}
        </main>
      </div>
    );
  }

  return (
    <div>
      <main>
        <Cover />
        <Problem />
        <WhatIf />
        <Meet />
        {/* <Picture /> hidden for now */}
        <Film />
        {/* <Jobs /> hidden for now */}
        {/* <Languages /> hidden for now */}
        <Apart />
        {/* <Next /> hidden for now */}
        <Outro />
      </main>
      <SoundToggle />
    </div>
  );
}
