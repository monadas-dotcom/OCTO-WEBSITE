import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';
import { clips } from '../clips';

export function Nav() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40));
  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        className={`flex w-full max-w-5xl items-center justify-between rounded-full py-2 pl-3 pr-2 transition-all duration-500 ${
          solid ? 'border border-line bg-paper/75 shadow-[0_8px_30px_rgb(0_0_0/0.05)] backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
          <img src={clips.wave} alt="" className="h-8 w-8" />
          octo
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          <a href="#story" className="transition-colors hover:text-ink">What he does</a>
          <a href="#moods" className="transition-colors hover:text-ink">Moods</a>
          <a href="#languages" className="transition-colors hover:text-ink">Languages</a>
          <a href="#promise" className="transition-colors hover:text-ink">Promise</a>
        </div>
        <a href="#talk" className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:scale-[1.03]">
          Say hey
        </a>
      </nav>
    </motion.header>
  );
}
