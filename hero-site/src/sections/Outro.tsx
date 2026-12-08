import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { clips } from '../clips';
import { PillButton } from '../components/Magnetic';
import { Kicker } from '../components/Slide';
import { close } from '../content';

// The close: one big line and Octo rising into the light as the page ends.
export function Outro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, (p) => `${(1 - p) * 45}%`);
  const rotate = useTransform(scrollYProgress, (p) => (1 - p) * -10);

  return (
    <section id="talk" ref={ref} aria-labelledby="talk-h" className="relative isolate overflow-hidden px-5 pt-[18vh] text-center">
      <div className="aurora" aria-hidden />
      <Kicker id="talk" center />
      <h2 id="talk-h" className="mx-auto max-w-5xl text-[clamp(2.8rem,7.4vw,7rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
        {close.title[0]}<br /><span className="text-gradient">{close.title[1]}</span>
      </h2>
      <p className="mx-auto mt-8 max-w-xl text-[19px] font-medium leading-[1.42] text-muted md:text-[22px]">{close.lead} Open the ACKO app and tap the mic to talk to Octo.</p>
      <div className="mt-10 flex justify-center">
        <PillButton href="#top">Talk to Octo</PillButton>
      </div>
      <div className="relative mx-auto mt-10 h-[min(56vh,84vw)] w-[min(56vh,84vw)]">
        <div className="glow inset-[10%]" />
        <motion.img src={clips.sleep} alt="Octo napping" loading="lazy" style={{ y, rotate }} className="relative h-full w-full object-contain" />
      </div>
      <footer className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-line py-8 text-[13px] text-muted md:flex-row">
        <span className="flex items-center gap-2 font-semibold text-ink">
          <img src={clips.wave} alt="" className="h-6 w-6" /> octo
        </span>
        <span>Octo is an AI. He’s here to explain, not to replace your policy documents.</span>
        <span>© 2026 ACKO</span>
      </footer>
    </section>
  );
}
