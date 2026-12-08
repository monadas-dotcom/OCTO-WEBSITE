import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { gap, pains, problemBeats, tasks, worry, yearlyStat } from '../content';
import { H, LEAD, Reveal, Rich } from '../components/Slide';

// The problem, pinned. First the jobs we carry alone stack up one by one,
// then two lines from the story, then the quiet worry in the household's own
// words. Then the cost, what goes wrong and the missing agent, as normal
// scrolling content. Octo is still nowhere to be seen.
//
// The pinned part is measured in screens: the task list gets two, every
// line after it one.
const LIST = 2;
const SCREENS = LIST + problemBeats.length + 1;

export function Problem() {
  const pin = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pin, offset: ['start start', 'end end'] });
  const [beat, setBeat] = useState(0); // 0 is the task list
  const [lit, setLit] = useState(1); // how many tasks are showing
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const screen = p * SCREENS;
    setLit(Math.min(tasks.length, 1 + Math.floor((screen / LIST) * tasks.length)));
    setBeat(screen < LIST ? 0 : Math.min(problemBeats.length + 1, 1 + Math.floor(screen - LIST)));
  });
  const dots = problemBeats.length + 2;

  return (
    <section id="problem" aria-labelledby="problem-h">
      <h2 id="problem-h" className="sr-only">
        {[...tasks, ...problemBeats, worry.lead, `“${worry.quote}”`].join(' ').replace(/[[\]]/g, '')}
      </h2>

      <div ref={pin} className="relative" style={{ height: `${SCREENS * 100}vh` }}>
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden px-5 md:px-8" aria-hidden>
          <div className="relative w-full max-w-6xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={beat}
                initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -40, filter: 'blur(10px)' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                {beat === 0 ? (
                  // The jobs, stacking up: each new one arrives, the earlier ones dim.
                  <div className="space-y-4 md:space-y-6">
                    {tasks.map((t, i) => (
                      <motion.p
                        key={t}
                        initial={false}
                        animate={{
                          opacity: i < lit ? (i === lit - 1 ? 1 : 0.32) : 0,
                          y: i < lit ? 0 : 24,
                          filter: i < lit ? 'blur(0px)' : 'blur(8px)',
                        }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="text-[clamp(2rem,5.2vw,4.8rem)] font-semibold leading-[1.04] tracking-[-0.045em]"
                      >
                        <Rich text={t} />
                      </motion.p>
                    ))}
                  </div>
                ) : beat <= problemBeats.length ? (
                  <p className="text-center text-[clamp(2.4rem,6vw,5.6rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
                    <Rich text={problemBeats[beat - 1]} />
                  </p>
                ) : (
                  <div className="text-center">
                    <p className={LEAD}>{worry.lead}</p>
                    <p className="mt-8 text-[clamp(2.8rem,7.6vw,7.4rem)] font-semibold italic leading-[1] tracking-[-0.05em] text-ink/80">
                      “{worry.quote}”
                    </p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
            {Array.from({ length: dots }, (_, i) => (
              <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === beat ? 'w-8 bg-ink' : 'w-3 bg-ink/20'}`} />
            ))}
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
        </Reveal>
      </div>
    </section>
  );
}

