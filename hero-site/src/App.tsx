import { Cover } from './sections/Cover';
import { WhyOctopus } from './sections/WhyOctopus';
import { Problem } from './sections/Problem';
import { WhatIf } from './sections/WhatIf';
import { Meet } from './sections/Meet';
import { Picture } from './sections/Picture';
import { Jobs } from './sections/Jobs';
import { Film } from './sections/Film';
import { Face } from './sections/Face';
import { Languages } from './sections/Languages';
import { Race } from './sections/Race';
import { Apart } from './sections/Apart';
import { Next } from './sections/Next';
import { Outro } from './sections/Outro';
import { ThemeToggle } from './components/ThemeToggle';

// The intro deck follows the positioning, top to bottom: the problem (how
// much of the household we handle on our own), the quiet worry, three "what
// if" questions, Octo takes over and introduces himself, the whole household
// picture, why an octopus, what he gets done, the film, why a company needs
// a face, eight weeks of agent launches against ACKO's one, where ACKO
// stands apart, where this goes, and peace of mind.
export default function App() {
  return (
    <div>
      <main>
        <Cover />
        <Problem />
        <WhatIf />
        <Meet />
        <Picture />
        <WhyOctopus />
        <Jobs />
        <Film />
        <Face />
        <Languages />
        <Race />
        <Apart />
        <Next />
        <Outro />
      </main>
      <ThemeToggle />
    </div>
  );
}
