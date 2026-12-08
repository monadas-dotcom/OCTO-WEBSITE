import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { clips } from '../clips';
import { PillButton } from '../components/Magnetic';
import { close, sidePages } from '../content';

// The close: one big line and Octo rising into the light as the page ends.
export function Outro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, (p) => `${(1 - p) * 45}%`);
  const rotate = useTransform(scrollYProgress, (p) => (1 - p) * -10);

  return (
    <section id="talk" ref={ref} aria-labelledby="talk-h" className="relative isolate overflow-hidden px-5 pt-[18vh] text-center">
      <div className="aurora" aria-hidden />
      <p className="mx-auto mb-10 max-w-2xl text-[clamp(1.25rem,2.2vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em] text-muted">
        {close.peace[0]}<br />{close.peace[1]}
      </p>
      <h2 id="talk-h" className="mx-auto max-w-5xl text-[clamp(3.2rem,10vw,9.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
        {close.title[0]}<br /><span className="text-gradient">{close.title[1]}</span>
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-[19px] font-medium leading-[1.42] text-muted md:text-[22px]">{close.lead}</p>
      <div className="mt-10 flex justify-center">
        <PillButton href="#top">Talk to Octo</PillButton>
      </div>
      <div className="relative mx-auto mt-10 h-[min(56vh,84vw)] w-[min(56vh,84vw)]">
        <div className="glow inset-[10%]" />
        <motion.img src={clips.sleep} alt="Octo napping" loading="lazy" style={{ y, rotate }} className="relative h-full w-full object-contain" />
      </div>
      <footer className="relative mx-auto max-w-7xl border-t border-line py-8 text-[13px] text-muted">
        {/* The side pages: the background story, off the main path. */}
        <nav aria-label="More about Octo" className="flex flex-wrap justify-center gap-2.5">
          {sidePages.map((pg) => (
            <a key={pg.hash} href={pg.hash} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[14px] font-medium text-ink transition-colors hover:bg-ink/5">
              {pg.label} <span aria-hidden>→</span>
            </a>
          ))}
        </nav>
        <div className="mt-8 flex flex-col items-center justify-between gap-3 md:flex-row">
          <span className="flex items-center gap-2 font-semibold text-ink">
            <img src={clips.wave} alt="" className="h-6 w-6" /> octo
          </span>
          <span>Octo is an AI. He’s here to explain, not to replace your policy documents.</span>
          <span>© 2026 ACKO</span>
        </div>
      </footer>
    </section>
  );
}
