import { motion, useInView, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

// The story film, right after the hero. It opens up from a card to the full
// width as it scrolls in, plays (muted) only while on screen, and has a
// sound toggle.
export function Film() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const inView = useInView(section, { amount: 0.35 });

  const { scrollYProgress } = useScroll({ target: section, offset: ['start end', 'center center'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.72, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [48, 20]);
  const captionY = useTransform(scrollYProgress, [0, 1], [40, 0]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (inView) v.play().catch(() => {});
    else v.pause();
  }, [inView]);

  return (
    <section ref={section} className="relative px-3 py-[8vh] md:px-6">
      <motion.div style={{ y: captionY }} className="mx-auto mb-8 flex max-w-6xl items-end justify-between gap-6 px-2">
        <h2 className="text-[clamp(1.8rem,4vw,3.2rem)] font-medium leading-[1] tracking-[-0.035em]">
          A morning <span className="font-serif font-normal italic">with Octo.</span>
        </h2>
        <p className="hidden max-w-xs text-sm text-muted md:block">Story 01 — the car finally gets sorted, from the sofa.</p>
      </motion.div>

      <motion.div
        style={{ scale, borderRadius: radius }}
        className="relative mx-auto aspect-video w-full max-w-[1400px] overflow-hidden bg-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.35)]"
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
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
          className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-paper/85 px-4 py-2 text-sm font-medium text-ink backdrop-blur transition-transform hover:scale-105 md:bottom-6 md:right-6"
        >
          <span className="relative flex h-3 w-3 items-end gap-[2px]">
            {[0, 1, 2].map((b) => (
              <motion.span
                key={b}
                className="w-[3px] rounded-full bg-ink"
                animate={muted ? { height: 3 } : { height: [3, 12, 5, 10, 3] }}
                transition={muted ? { duration: 0.2 } : { duration: 1, repeat: Infinity, delay: b * 0.15 }}
              />
            ))}
          </span>
          {muted ? 'Sound on' : 'Sound off'}
        </button>
      </motion.div>
    </section>
  );
}
