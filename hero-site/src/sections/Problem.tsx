import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, useState } from 'react';
import { gap, pains, problemBeats, yearly, yearlyStat } from '../content';
import { H, Kicker, LEAD, Reveal, Rich } from '../components/Slide';

// Where the yearly tasks float in the first beat: [left %, top %, tilt].
// They sit in bands above and below the headline, never over it.
const spots: [number, number, number][] = [
  [8, 16, -6], [72, 14, 5], [14, 78, 4], [78, 76, -5], [36, 12, 3], [52, 86, -3], [30, 88, -4], [88, 24, 6],
];

// The problem, pinned for three screens: one line at a time, with the
// household's yearly tasks scattered around the first line. Then the cost,
// what goes wrong, and the missing agent, as normal scrolling content.
export function Problem() {
  const pin = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] });
  const [beat, setBeat] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setBeat(Math.min(problemBeats.length - 1, Math.floor(p * problemBeats.length))));
  const scatter = useTransform(scrollYProgress, [0, 0.33], [0, 1]);
  // A function transform, so it runs on the main thread like the rest.
  const chipOpacity = useTransform(scrollYProgress, (p) => Math.max(0, Math.min(1, (0.34 - p) / 0.1)));

  return (
    <section id="problem" aria-labelledby="problem-h">
      <h2 id="problem-h" className="sr-only">{problemBeats.join(' ').replace(/[[\]]/g, '')}</h2>

      <div ref={pin} className="relative" style={{ height: `${problemBeats.length * 100}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-5">
          {/* The scattered yearly tasks drift apart as you scroll. */}
          <motion.div style={{ opacity: chipOpacity }} className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
            {yearly.map((y, i) => (
              <Chip key={y} label={y} spot={spots[i]} scatter={scatter} />
            ))}
          </motion.div>

          <div className="relative max-w-5xl text-center" aria-hidden>
            <Kicker id="problem" center />
            <AnimatePresence mode="wait">
              <motion.p
                key={beat}
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`font-semibold leading-[1.02] tracking-[-0.05em] ${
                  beat === 1 ? 'text-[clamp(3rem,8.4vw,8rem)]' : 'text-[clamp(2.4rem,6vw,5.6rem)]'
                }`}
              >
                <Rich text={problemBeats[beat]} />
              </motion.p>
            </AnimatePresence>
            <div className="mt-10 flex justify-center gap-2">
              {problemBeats.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === beat ? 'w-8 bg-ink' : 'w-3 bg-ink/20'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The cost, what goes wrong, and the missing agent. */}
      <div className="mx-auto max-w-7xl px-5 pb-[18vh] md:px-8">
        <Reveal className="text-center">
          <p className="text-[17px] font-semibold text-muted">What it adds up to</p>
          <p className="text-gradient mt-3 text-[clamp(3.4rem,10vw,9.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">{yearlyStat[0]}</p>
          <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>{yearlyStat[1]}</p>
        </Reveal>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {pains.map(([t, b], i) => (
            <Reveal key={t} delay={i * 0.08} className="card p-8 md:p-10">
              <span className="text-gradient text-[15px] font-semibold tabular-nums">0{i + 1}</span>
              <h3 className="mt-16 text-[24px] font-semibold leading-tight tracking-[-0.025em]">{t}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{b}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-[18vh] text-center">
          <p className={H}>
            {gap.title.split(' ').slice(0, 2).join(' ')}<br />
            <span className="text-gradient">{gap.title.split(' ').slice(2).join(' ')}</span>
          </p>
          <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>{gap.body}</p>
          <p className="mt-12 text-[22px] font-semibold">Someone should step in.</p>
        </Reveal>
      </div>
    </section>
  );
}

function Chip({ label, spot, scatter }: { label: string; spot: [number, number, number]; scatter: MotionValue<number> }) {
  const [l, t, r] = spot;
  const dx = (l - 50) * 1.2;
  const dy = (t - 50) * 1.2;
  const x = useTransform(scatter, [0, 1], [0, dx * 4]);
  const y = useTransform(scatter, [0, 1], [0, dy * 4]);
  return (
    <motion.span
      style={{ left: `${l}%`, top: `${t}%`, rotate: r, x, y }}
      className="absolute rounded-full border border-line bg-glass px-4 py-2 text-[15px] font-medium text-ink backdrop-blur-md"
    >
      {label}
    </motion.span>
  );
}
