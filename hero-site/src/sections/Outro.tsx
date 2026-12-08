import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { clips } from '../clips';
import { PillButton } from '../components/Magnetic';

export function Outro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  // Octo rises from below the fold as you reach the end of the page.
  const y = useTransform(scrollYProgress, [0, 1], ['45%', '0%']);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 0]);

  return (
    <section id="talk" ref={ref} className="relative overflow-hidden px-5 pt-[16vh] text-center">
      <h2 className="mx-auto max-w-4xl text-[clamp(2.6rem,8vw,7rem)] font-medium leading-[0.92] tracking-[-0.045em]">
        Say hey <span className="font-serif font-normal italic">to Octo.</span>
      </h2>
      <p className="mx-auto mt-6 max-w-md text-muted">Open the ACKO app and tap the mic. He’s been waiting — well, napping.</p>
      <div className="mt-9 flex justify-center">
        <PillButton href="#top">Talk to Octo</PillButton>
      </div>
      <motion.img
        src={clips.sleep}
        alt="Octo napping"
        loading="lazy"
        style={{ y, rotate }}
        className="mx-auto mt-10 h-[min(52vh,80vw)] w-[min(52vh,80vw)] object-contain"
      />
      <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line py-8 text-sm text-muted md:flex-row">
        <span className="flex items-center gap-2 font-medium text-ink">
          <img src={clips.wave} alt="" className="h-6 w-6" /> octo
        </span>
        <span>Octo is an AI. He’s here to explain, not to replace your policy documents.</span>
        <span>© 2026 ACKO</span>
      </footer>
    </section>
  );
}
