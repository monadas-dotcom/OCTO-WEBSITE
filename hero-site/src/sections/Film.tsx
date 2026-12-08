import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../clips';
import { Kicker } from '../components/Slide';

// The story film as a scroll expansion (after the "scroll media expansion
// hero" pattern on 21st.dev, written here): it starts as a small card between
// the two halves of the title, and as you scroll the halves slide apart and
// the film grows to fill the screen. It plays, muted, once it's open.
export function Film() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [open, setOpen] = useState(false);
  const inView = useInView(section, { amount: 0.2 });

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const k = (a: number, b: number) => (p: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const grow = k(0, 0.6);
  // Function transforms: computed on the main thread, in step with the scroll.
  const width = useTransform(scrollYProgress, (p) => `${30 + grow(p) * 70}vw`);
  const height = useTransform(scrollYProgress, (p) => `${42 + grow(p) * 58}svh`);
  const radius = useTransform(scrollYProgress, (p) => 32 * (1 - grow(p)));
  const leftX = useTransform(scrollYProgress, (p) => `${-grow(p) * 60}vw`);
  const rightX = useTransform(scrollYProgress, (p) => `${grow(p) * 60}vw`);
  const titleOpacity = useTransform(scrollYProgress, (p) => 1 - k(0.3, 0.55)(p));
  useMotionValueEvent(scrollYProgress, 'change', (p) => setOpen(p > 0.55));

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView && open) v.play().catch(() => {});
    else v.pause();
  }, [inView, open]);

  return (
    <section id="film" ref={section} aria-labelledby="film-h" className="relative h-[260vh]">
      <h2 id="film-h" className="sr-only">Let me show you: a morning with Octo.</h2>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.div style={{ opacity: titleOpacity }} className="absolute top-[12vh] text-center" aria-hidden>
          <Kicker id="film" center />
        </motion.div>

        <motion.div
          style={{ width, height, borderRadius: radius }}
          className="relative z-10 overflow-hidden bg-paper-2 shadow-[0_60px_120px_-40px_rgb(157_140_255/0.45)]"
        >
          <video
            ref={video}
            src={`${import.meta.env.BASE_URL}video/octo-story.mp4`}
            poster={`${import.meta.env.BASE_URL}video/octo-story-poster.jpg`}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
          <motion.div initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }} className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/50 to-transparent p-5 md:p-8">
            <p className="max-w-sm text-sm text-white/85 md:text-base">A slow morning on the sofa, Octo on his shoulder, and the car finally gets sorted.</p>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
            >
              <span className="relative flex h-3 w-3 items-end gap-[2px]">
                {[0, 1, 2].map((b) => (
                  <motion.span
                    key={b}
                    className="w-[3px] rounded-full bg-black"
                    animate={muted ? { height: 3 } : { height: [3, 12, 5, 10, 3] }}
                    transition={muted ? { duration: 0.2 } : { duration: 1, repeat: Infinity, delay: b * 0.15 }}
                  />
                ))}
              </span>
              {muted ? 'Sound on' : 'Sound off'}
            </button>
          </motion.div>
        </motion.div>

        {/* The two halves of the title, either side of the film. */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-[48svh] md:flex-row md:gap-[42vw] text-[clamp(2.6rem,7vw,6.4rem)] font-medium leading-none tracking-[-0.045em]" aria-hidden>
          <motion.span style={{ x: leftX, opacity: titleOpacity }} className="flex items-center gap-3 whitespace-nowrap">
            <img src={clips.talk} alt="" className="h-[1.1em] w-[1.1em] object-contain" />
            Let me
          </motion.span>
          <motion.span style={{ x: rightX, opacity: titleOpacity }} className="whitespace-nowrap text-gradient">show you.</motion.span>
        </div>
      </div>
    </section>
  );
}
