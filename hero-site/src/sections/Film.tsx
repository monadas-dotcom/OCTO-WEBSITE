import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useSound } from '../sound';

// The story film as a scroll expansion (after the "scroll media expansion
// hero" pattern on 21st.dev, written here): it starts as a small card between
// the two halves of the title, and as you scroll the halves slide apart and
// the film grows to fill the screen. It plays from the start each time it
// opens, with sound when the site's sound is on (the default), fading in as it
// opens. It always tries sound first, with no click needed; if the browser
// refuses sound before a click or key press, it plays muted and the sound
// comes on at the first one.
export function Film() {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const sound = useSound();
  // The film's own switch; it follows the site switch when that changes.
  const [muted, setMuted] = useState(!sound);
  useEffect(() => setMuted(!sound), [sound]);
  // True while sound is wanted but the browser hasn't allowed it yet.
  const [blocked, setBlocked] = useState(false);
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
    if (!(inView && open)) {
      // Scrolled away: stop, and rewind so it starts over on the way back.
      v.pause();
      if (v.currentTime > 0) v.currentTime = 0;
      return;
    }
    v.muted = muted;
    setBlocked(false);
    if (!muted) fadeIn(v);
    v.play().catch(() => {
      // Sound refused after all: play muted, and unmute at the next gesture.
      v.muted = true;
      setBlocked(true);
      v.play().catch(() => {});
    });
  }, [inView, open, muted]);

  // The browser refused sound: bring it in at the first click or key press.
  useEffect(() => {
    if (!blocked) return;
    const go = () => {
      const v = video.current;
      setBlocked(false);
      if (!v || muted || v.paused) return;
      v.muted = false;
      fadeIn(v);
    };
    addEventListener('octo-unlock', go);
    addEventListener('pointerdown', go);
    return () => {
      removeEventListener('octo-unlock', go);
      removeEventListener('pointerdown', go);
    };
  }, [blocked, muted]);

  const silent = muted || blocked;

  return (
    <section id="film" ref={section} aria-labelledby="film-h" className="relative h-[260vh]">
      <h2 id="film-h" className="sr-only">Let us show you: a morning with Octo.</h2>
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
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
          <motion.div initial={false} animate={{ opacity: open ? 1 : 0, y: open ? 0 : 12 }} className="absolute inset-x-0 bottom-0 flex items-end justify-end gap-4 bg-gradient-to-t from-black/50 to-transparent p-5 md:p-8">
            <button
              type="button"
              onClick={() => setMuted(!silent)}
              aria-label={silent ? 'Turn sound on' : 'Turn sound off'}
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black transition-transform hover:scale-105"
            >
              <span className="relative flex h-3 w-3 items-end gap-[2px]">
                {[0, 1, 2].map((b) => (
                  <motion.span
                    key={b}
                    className="w-[3px] rounded-full bg-black"
                    animate={silent ? { height: 3 } : { height: [3, 12, 5, 10, 3] }}
                    transition={silent ? { duration: 0.2 } : { duration: 1, repeat: Infinity, delay: b * 0.15 }}
                  />
                ))}
              </span>
              {silent ? 'Sound on' : 'Sound off'}
            </button>
          </motion.div>
        </motion.div>

        {/* The two halves of the title, either side of the film. */}
        <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-[48svh] md:flex-row md:gap-[42vw] text-[clamp(2.6rem,7vw,6.4rem)] font-medium leading-none tracking-[-0.045em]" aria-hidden>
          <motion.span style={{ x: leftX, opacity: titleOpacity }} className="whitespace-nowrap">
            Let us
          </motion.span>
          <motion.span style={{ x: rightX, opacity: titleOpacity }} className="whitespace-nowrap text-gradient">show you.</motion.span>
        </div>
      </div>
    </section>
  );
}

// Brings the film's volume up from silence over about 0.6s, so the sound
// arrives with the film opening rather than all at once.
function fadeIn(v: HTMLVideoElement) {
  v.volume = 0;
  const t0 = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - t0) / 600);
    v.volume = t * t * (3 - 2 * t);
    if (t < 1 && !v.muted) requestAnimationFrame(step);
    else if (v.muted) v.volume = 1;
  };
  requestAnimationFrame(step);
}
