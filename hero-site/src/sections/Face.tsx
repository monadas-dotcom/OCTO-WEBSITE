import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { clips } from '../clips';
import { faceReasons, states } from '../content';
import { H, Kicker, Reveal } from '../components/Slide';

// Why a company needs a face: four short reasons, then the proof. Octo, lit
// on a stage, with a segmented control to see each state he can show.
export function Face() {
  const [state, setState] = useState(2);
  return (
    <section id="face" aria-labelledby="face-h" className="mx-auto max-w-7xl px-5 py-[18vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="face" center />
        <h2 id="face-h" className={H}>
          Why give a company<br /><span className="text-gradient">a face?</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {faceReasons.map(([t, b], i) => (
          <Reveal key={t} delay={i * 0.06} className="border-t border-line pt-6">
            <h3 className="text-[21px] font-semibold leading-tight tracking-[-0.02em]">{t}</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-muted">{b}</p>
          </Reveal>
        ))}
      </div>

      {/* The stage */}
      <Reveal className="card relative isolate mt-[12vh] overflow-hidden px-6 pb-10 pt-14 text-center md:px-12 md:pt-20">
        <div className="aurora" aria-hidden />
        <p className="text-[17px] font-semibold text-muted">One look tells you</p>
        <p className="mt-2 text-[clamp(2.2rem,5vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
          Octo is{' '}
          <AnimatePresence mode="wait">
            <motion.span
              key={state}
              initial={{ opacity: 0, y: '0.3em' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '-0.3em' }}
              transition={{ duration: 0.3 }}
              className="text-gradient inline-block"
            >
              {states[state][1].toLowerCase()}.
            </motion.span>
          </AnimatePresence>
        </p>

        <div className="relative mx-auto mt-6 aspect-square w-full max-w-[420px]">
          <div className="glow inset-[8%]" />
          <AnimatePresence mode="popLayout">
            <motion.img
              key={states[state][0]}
              src={clips[states[state][0]]}
              alt={`Octo, ${states[state][1].toLowerCase()}`}
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          </AnimatePresence>
        </div>

        {/* Segmented control */}
        <div className="mx-auto mt-6 inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-line bg-glass p-1.5 backdrop-blur-md">
          {states.map(([, label], i) => (
            <button
              key={label}
              type="button"
              onClick={() => setState(i)}
              onMouseEnter={() => setState(i)}
              className="relative min-h-11 rounded-full px-4 text-[15px] font-medium transition-colors"
            >
              {i === state && <motion.span layoutId="state-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
              <span className={`relative ${i === state ? 'text-on-ink' : 'text-muted hover:text-ink'}`}>{label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <p className="mx-auto mt-10 max-w-2xl text-center text-[17px] text-muted">
        The biggest AI launches this year reached the same idea: give the agent a character.
      </p>
    </section>
  );
}
