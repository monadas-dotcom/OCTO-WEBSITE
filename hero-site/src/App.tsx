import { Nav } from './sections/Nav';
import { Hero } from './sections/Hero';
import { Film } from './sections/Film';
import { Statement } from './sections/Statement';
import { Story } from './sections/Story';
import { Moods } from './sections/Moods';
import { Languages } from './sections/Languages';
import { Promises } from './sections/Promises';
import { Outro } from './sections/Outro';

export default function App() {
  return (
    <div className="grain">
      <Nav />
      <main>
        <Hero />
        <Film />
        <Statement />
        <Story />
        <Moods />
        <Languages />
        <Promises />
        <Outro />
      </main>
    </div>
  );
}
