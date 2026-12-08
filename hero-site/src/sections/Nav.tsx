import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useEffect, useState } from 'react';
import { clips } from '../clips';
import { slides } from '../content';

// Which slide is on screen: the last one whose top has passed 40% of the window.
function currentSlide() {
  let at = 0;
  slides.forEach((s, i) => {
    const el = document.getElementById(s.id);
    if (el && el.getBoundingClientRect().top <= innerHeight * 0.4) at = i;
  });
  return at;
}

// While a smooth scroll is still on its way, the next press counts from
// where it's going, not from where the page happens to be.
let target = { i: 0, at: 0 };
function step(by: number) {
  const from = performance.now() - target.at < 1200 ? target.i : currentSlide();
  go(from + by);
}
function go(i: number) {
  const n = Math.max(0, Math.min(slides.length - 1, i));
  target = { i: n, at: performance.now() };
  document.getElementById(slides[n].id)?.scrollIntoView({ behavior: 'smooth' });
}

// Floating pill nav that doubles as the deck's slide counter, with a thin
// progress line. Left and right arrow keys move a whole slide.
export function Nav() {
  const { scrollY, scrollYProgress } = useScroll();
  const [solid, setSolid] = useState(false);
  const [at, setAt] = useState(0);
  useMotionValueEvent(scrollY, 'change', (y) => { setSolid(y > 40); setAt(currentSlide()); });

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Slides"
        className={`relative flex w-full max-w-5xl items-center justify-between overflow-hidden rounded-full py-2 pl-3 pr-2 transition-[background-color,border-color,box-shadow] duration-500 ${
          solid ? 'border border-line bg-paper/75 shadow-[0_8px_30px_rgb(0_0_0/0.05)] backdrop-blur-xl' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="flex items-center gap-2 text-[17px] font-semibold tracking-tight">
          <img src={clips.wave} alt="" className="h-8 w-8" />
          octo
        </a>

        <div className="flex items-center gap-1 text-sm">
          <button type="button" onClick={() => step(-1)} aria-label="Previous slide" className="hidden h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink sm:flex">←</button>
          <div className="relative flex h-9 min-w-[11rem] items-center justify-center overflow-hidden px-2 text-center">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={at}
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="whitespace-nowrap"
              >
                <span className="tabular-nums text-muted">{String(at + 1).padStart(2, '0')} / {slides.length}</span>
                <span className="ml-2 font-medium">{slides[at].label}</span>
              </motion.span>
            </AnimatePresence>
          </div>
          <button type="button" onClick={() => step(1)} aria-label="Next slide" className="hidden h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink/5 hover:text-ink sm:flex">→</button>
        </div>

        <a href="#talk" className="hidden rounded-full bg-ink px-4 py-2 text-sm font-medium text-paper transition-transform hover:scale-[1.03] sm:block">
          Say hey
        </a>

        <motion.span style={{ scaleX: scrollYProgress }} className="absolute inset-x-6 bottom-0 h-px origin-left bg-ink/40" aria-hidden />
      </nav>
    </motion.header>
  );
}
