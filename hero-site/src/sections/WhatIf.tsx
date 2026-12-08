import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useRef } from 'react';
import { tone } from '../sound';
import { whatIfs } from '../content';
import { Rich } from '../components/Slide';

// Three questions, pinned on one screen. Each line lights up in turn as you
// scroll, then Octo's takeover answers them.
export function WhatIf() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // A soft tick as each question lights up.
  const lit = useRef(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const n = Math.min(whatIfs.length, Math.floor((v / 0.8) * whatIfs.length));
    if (n > lit.current) tone('tick');
    lit.current = n;
  });

  return (
    <section id="whatif" ref={ref} aria-labelledby="whatif-h" className="relative" style={{ height: `${whatIfs.length * 70 + 60}vh` }}>
      <h2 id="whatif-h" className="sr-only">{['But…', ...whatIfs].join(' ').replace(/[[\]\n]/g, ' ')}</h2>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-5 md:px-8" aria-hidden>
        <div className="mx-auto w-full max-w-6xl">
          <p className="mb-6 text-[clamp(2rem,5vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.045em] text-muted md:mb-8">But…</p>
          <div className="space-y-6 md:space-y-8">
            {whatIfs.map((q, i) => (
              <Line key={q} text={q} i={i} p={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ text, i, p }: { text: string; i: number; p: MotionValue<number> }) {
  // Each line has its own slice of the scroll; it stays lit once reached.
  const n = whatIfs.length;
  const a = (i / n) * 0.8, b = a + 0.8 / n;
  const opacity = useTransform(p, (v) => 0.14 + 0.86 * Math.max(0, Math.min(1, (v - a) / (b - a))));
  const x = useTransform(p, (v) => `${(1 - Math.max(0, Math.min(1, (v - a) / (b - a)))) * 0.4}em`);
  return (
    <motion.p style={{ opacity, x }} className="whitespace-pre-line text-[clamp(2rem,5vw,4.6rem)] font-semibold leading-[1.06] tracking-[-0.045em]">
      <Rich text={text} />
    </motion.p>
  );
}
