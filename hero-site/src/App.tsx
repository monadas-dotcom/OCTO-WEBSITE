import { Cover } from './sections/Cover';
import { WhyOctopus } from './sections/WhyOctopus';
import { Problem } from './sections/Problem';
import { Meet } from './sections/Meet';
import { Jobs } from './sections/Jobs';
import { Film } from './sections/Film';
import { Face } from './sections/Face';
import { Languages } from './sections/Languages';
import { Race } from './sections/Race';
import { Apart } from './sections/Apart';
import { Next } from './sections/Next';
import { Outro } from './sections/Outro';
import { ThemeToggle } from './components/ThemeToggle';

// The intro deck, top to bottom: why an octopus, the problem, Octo takes
// over and introduces himself, what he does, the film, why a company needs
// a face, eight weeks of agent launches against ACKO's one, where ACKO
// stands apart, where this goes, and the close.
export default function App() {
  return (
    <div>
      <main>
        <Cover />
        <WhyOctopus />
        <Problem />
        <Meet />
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
