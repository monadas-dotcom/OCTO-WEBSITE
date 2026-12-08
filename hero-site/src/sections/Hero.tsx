import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';
import { clips, type ClipName } from '../clips';
import { BlurText } from '../components/BlurText';
import { PillButton } from '../components/Magnetic';

// Tap Octo and he moves to his next mood, with something to say about it.
const moods: { clip: ClipName; line: string }[] = [
  { clip: 'talk', line: 'Hey! I’m Octo.' },
  { clip: 'idea', line: 'Ooh, I can explain that.' },
  { clip: 'hug', line: 'Rough day? I’ve got you.' },
  { clip: 'celebrate', line: 'Claim approved!' },
  { clip: 'cool', line: 'Fine print? Easy.' },
  { clip: 'music', line: 'Just vibing till you need me.' },
  { clip: 'peek', line: 'Psst. Your renewal’s next week.' },
];

export function Hero() {
  const [i, setI] = useState(0);
  const [bubble, setBubble] = useState(false);
  // The clips are a few MB each: show the small still until the first one
  // arrives, then fetch the other moods so taps swap instantly.
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (ready) moods.forEach((m) => { new Image().src = clips[m.clip]; });
  }, [ready]);

  // Cursor position, -0.5..0.5 across the window, softened by springs.
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const octoX = useTransform(mx, (v) => v * 40);
  const octoY = useTransform(my, (v) => v * 24);
  const rotate = useTransform(mx, (v) => v * 8);
  const wordX = useTransform(mx, (v) => v * -30);
  const shadowScale = useTransform(my, (v) => 1 - v * 0.15);

  useEffect(() => {
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener('pointermove', move);
    const t = setTimeout(() => setBubble(true), 1600);
    return () => { removeEventListener('pointermove', move); clearTimeout(t); };
  }, [mx, my]);

  const mood = moods[i];
  const next = () => { setI((n) => (n + 1) % moods.length); setBubble(true); };

  return (
    <section id="top" className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28">
      {/* Soft light pooled behind him; no colour of its own. */}
      <div className="pointer-events-none absolute left-1/2 top-[44%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white blur-[90px]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: wordX }}
        className="pointer-events-none absolute top-[44%] -translate-y-1/2 select-none font-serif text-[38vw] leading-none tracking-[-0.04em] text-ink/[0.06] md:text-[30vw]"
        aria-hidden
      >
        octo
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 mb-2 flex items-center gap-2 rounded-full border border-line bg-white/60 px-3 py-1.5 text-xs font-medium text-muted backdrop-blur"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
        </span>
        Now living in the ACKO app
      </motion.p>

      {/* Octo himself */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.button
          type="button"
          onClick={next}
          aria-label="Tap Octo to change his mood"
          initial={{ y: 80, opacity: 0, scale: 0.8 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 70, damping: 12, delay: 0.3 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.94 }}
          style={{ x: octoX, y: octoY, rotate }}
          className="relative h-[min(50vh,80vw)] w-[min(50vh,80vw)] cursor-pointer outline-none"
        >
          <div className="h-full w-full animate-float">
            <img
              src={clips.still}
              alt=""
              aria-hidden
              className={`absolute inset-[11%] h-[78%] w-[78%] object-contain transition-opacity duration-500 ${ready ? 'opacity-0' : 'opacity-100'}`}
            />
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={mood.clip}
                src={clips[mood.clip]}
                alt="Octo, a fuzzy purple octopus"
                draggable={false}
                onLoad={() => setReady(true)}
                initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_30px_40px_rgb(40_20_60/0.18)]"
              />
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            {bubble && (
              <motion.div
                key={mood.line}
                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                className="absolute right-[4%] top-[14%] origin-bottom-left whitespace-nowrap rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-left text-sm font-medium shadow-[0_10px_30px_rgb(0_0_0/0.08)] md:right-[-2%] md:text-base"
              >
                {mood.line}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
        <motion.div style={{ scaleX: shadowScale }} className="-mt-6 h-6 w-[38%] rounded-[50%] bg-ink/10 blur-md" />
      </div>

      <div className="relative z-10 mt-2 flex max-w-4xl flex-col items-center text-center">
        <h1 className="text-[clamp(2.4rem,6vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.035em]">
          <BlurText text="The friend who" delay={0.7} />{' '}
          <span className="font-serif font-normal italic tracking-[-0.02em]">
            <BlurText text="gets insurance." delay={0.9} />
          </span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-5 max-w-md text-[17px] leading-relaxed text-muted"
        >
          Octo reads the fine print, keeps track of what matters and speaks up when things go wrong. Just talk to him.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <PillButton href="#talk">Talk to Octo</PillButton>
          <PillButton href="#story" dark={false}>Get to know him</PillButton>
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-xs text-muted md:block"
      >
        psst — tap him
      </motion.p>
    </section>
  );
}
