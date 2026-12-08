import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { clips } from '../clips';
import { PillButton } from '../components/Magnetic';
import { Kicker } from '../components/Slide';

// The close: one big line and Octo rising into the light as the page ends.
export function Outro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const y = useTransform(scrollYProgress, (p) => `${(1 - p) * 45}%`);
  const rotate = useTransform(scrollYProgress, (p) => (1 - p) * -10);

  return (
    <section id="talk" ref={ref} className="relative isolate overflow-hidden px-5 pt-[18vh] text-center">
      <div className="aurora" aria-hidden />
      <Kicker id="talk" center />
      <h2 className="mx-auto max-w-5xl text-[clamp(3.2rem,10vw,9.5rem)] font-semibold leading-[0.92] tracking-[-0.055em]">
        Say hey<br /><span className="text-gradient">to Octo.</span>
      </h2>
      <p className="mx-auto mt-8 max-w-md text-[19px] font-medium leading-[1.42] text-muted md:text-[22px]">Open the ACKO app and tap the mic. He’s been waiting. Well, napping.</p>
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
