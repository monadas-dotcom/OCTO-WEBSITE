import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useRef, useState } from 'react';
import { clips, type ClipName } from '../clips';

// Octo stays pinned in the middle while the reasons scroll past; each
// reason puts him in a different outfit.
const beats: { clip: ClipName; kicker: string; title: string; body: string }[] = [
  { clip: 'policy', kicker: '01 — Understands', title: 'Your policy, in plain words.', body: 'Ask what you’re covered for and get a straight answer: what’s in, what’s out, and the one thing worth checking.' },
  { clip: 'mechanic', kicker: '02 — Explains', title: 'Jargon, translated.', body: 'IDV, no-claim bonus, zero-dep. Octo turns every term into something you could explain to your mum.' },
  { clip: 'claims', kicker: '03 — Advocates', title: 'On your side when it counts.', body: 'Had an accident? He checks you’re safe first, then walks you through what happens next — one step at a time.' },
  { clip: 'doctor', kicker: '04 — Remembers', title: 'Keeps track, so you don’t.', body: 'Renewals, waiting periods, the add-on you meant to look at. Octo keeps the household’s cover in one head — his.' },
];

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.min(beats.length - 1, Math.floor(p * beats.length))));
  const beat = beats[active];

  return (
    <section id="story" ref={ref} className="relative" style={{ height: `${beats.length * 100}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 px-5 md:grid-cols-[1fr_minmax(0,1.1fr)_1fr] md:px-8">
          {/* Left: the reason */}
          <div className="order-2 min-h-[220px] md:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -24, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">{beat.kicker}</p>
                <h3 className="text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.03em]">{beat.title}</h3>
                <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-muted">{beat.body}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Middle: Octo */}
          <div className="relative order-1 mx-auto aspect-square w-[min(70vw,46vh)] md:order-2 md:w-[125%] md:max-w-[620px] md:-mx-[12%]">
            <div className="absolute inset-[8%] rounded-full border border-line" />
            <div className="absolute inset-[22%] rounded-full bg-white blur-3xl" />
            <AnimatePresence mode="popLayout">
              <motion.img
                key={beat.clip}
                src={clips[beat.clip]}
                alt=""
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9, rotate: 6 }}
                transition={{ type: 'spring', stiffness: 120, damping: 16 }}
                className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_24px_30px_rgb(40_20_60/0.15)]"
              />
            </AnimatePresence>
          </div>

          {/* Right: progress */}
          <div className="order-3 hidden flex-col items-end gap-3 md:flex">
            {beats.map((b, i) => (
              <div key={b.kicker} className="flex items-center gap-3 text-sm">
                <span className={`transition-colors duration-300 ${i === active ? 'text-ink' : 'text-muted/50'}`}>{b.kicker.split('— ')[1]}</span>
                <span className="relative h-px w-10 overflow-hidden bg-line">
                  <motion.span
                    className="absolute inset-0 origin-left bg-ink"
                    animate={{ scaleX: i <= active ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
