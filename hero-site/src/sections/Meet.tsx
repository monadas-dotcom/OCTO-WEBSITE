import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useMotionValue, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../clips';
import { selfIntro } from '../content';
import { CutReveal, Kicker } from '../components/Slide';

// Octo takes over. A dark circle opens from the middle until it fills the
// screen, Octo springs up inside it, and then he introduces himself, one
// line per screen of scrolling, changing mood with each line.
export function Meet() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [line, setLine] = useState(0);
  const [open, setOpen] = useState(false);
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setOpen(p > 0.12);
    setLine(Math.max(0, Math.min(selfIntro.length - 1, Math.floor(((p - 0.16) / 0.84) * selfIntro.length))));
  });

  // The takeover: a circle that grows past the corners. Function
  // transforms keep these on the main thread, in step with the scroll.
  const t = (a: number, b: number) => (p: number) => Math.max(0, Math.min(1, (p - a) / (b - a)));
  const grow = t(0, 0.16), rise = t(0.02, 0.18);
  const clip = useTransform(scrollYProgress, (p) => `circle(${grow(p) * 150}% at 50% 55%)`);
  const octoScale = useTransform(scrollYProgress, (p) => 0.3 + rise(p) * 0.7);
  const octoY = useTransform(scrollYProgress, (p) => `${(1 - rise(p)) * 30}%`);

  // He leans toward the cursor.
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const leanX = useTransform(mx, (v) => v * 36);
  const leanY = useTransform(my, (v) => v * 20);
  const rotate = useTransform(mx, (v) => v * 8);
  useEffect(() => {
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, [mx, my]);

  // Fetch his other moods early so each line swaps instantly.
  useEffect(() => { selfIntro.forEach((s) => { new Image().src = clips[s.clip]; }); }, []);

  const say = selfIntro[line];

  return (
    <section id="meet" ref={ref} aria-labelledby="meet-h" className="relative" style={{ height: `${(selfIntro.length + 1) * 100}vh` }}>
      <h2 id="meet-h" className="sr-only">Meet Octo. {selfIntro.map((s) => s.line).join(' ')}</h2>
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 isolate bg-[image:var(--stage)] text-ink" aria-hidden>
          <div className="aurora" />
          {/* Soft light behind him, and the faint wordmark. */}
          <div className="glow left-1/2 top-[55%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 md:left-[30%]" />
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[30vw] font-semibold leading-none tracking-[-0.04em] text-ink/[0.035]">
            octo
          </div>

          <div className="relative mx-auto grid h-full max-w-6xl grid-rows-[auto_1fr] items-center px-5 pt-24 md:grid-cols-[1fr_1.05fr] md:grid-rows-1 md:gap-10 md:px-8 md:pt-0">
            {/* Octo */}
            <motion.div style={{ scale: octoScale, y: octoY }} className="relative mx-auto aspect-square w-[min(44vh,72vw)] md:w-full md:max-w-[520px]">
              <motion.div style={{ x: leanX, y: leanY, rotate }} className="h-full w-full animate-float">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.img
                    key={say.clip}
                    src={clips[say.clip]}
                    alt=""
                    draggable={false}
                    initial={{ opacity: 0, scale: 0.88, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.6)]"
                  />
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* What he says */}
            <div className="self-start md:self-center">
              <motion.div initial={false} animate={{ opacity: open ? 1 : 0 }} transition={{ duration: 0.6 }}>
                <Kicker id="meet" dark />
              </motion.div>
              <AnimatePresence mode="wait">
                {open && (
                  <motion.div
                    key={line}
                    initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className={`font-semibold leading-[1.02] tracking-[-0.045em] ${line === 0 ? 'text-[clamp(3.4rem,9vw,8.4rem)]' : 'text-[clamp(2rem,4vw,3.6rem)]'}`}>
                      {line === 0 ? (
                        <><CutReveal text="Hi. I’m" /> <motion.span className="text-gradient inline-block" initial={{ opacity: 0, y: '0.4em' }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 20, delay: 0.25 }}>Octo.</motion.span></>
                      ) : (
                        say.line
                      )}
                    </p>
                    {say.sub && <p className="mt-6 text-[19px] font-medium text-muted md:text-[22px]">{say.sub}</p>}
                  </motion.div>
                )}
              </AnimatePresence>
              <div className="mt-10 flex gap-2">
                {selfIntro.map((_, i) => (
                  <span key={i} className={`h-1 rounded-full transition-all duration-500 ${open && i === line ? 'w-8 bg-ink' : 'w-3 bg-ink/20'}`} />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
