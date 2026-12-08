import {
  AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../clips';
import { selfIntro, tunnelCards, tunnelLead } from '../content';
import { CutReveal, Kicker } from '../components/Slide';

// Octo's entrance, after the 21st.dev "Perspective Tunnel Hero" pattern
// (MIT): a 3D fly-through where cards burst out of a golden-angle tunnel
// toward the camera as you scroll. Here the cards are the household's own
// paperwork, every renewal notice, lab report and bill, and they rush past
// you until the tunnel empties and Octo is waiting at the end of it. Then he
// introduces himself, one line per stretch of scrolling.

const GAP = 520; // depth between cards, px
const N = tunnelCards.length;
const DEPTH = (N + 2) * GAP + 600; // how far the camera travels: past the last card, to Octo
const LEAD = 0.12; // the opening lines own the first stretch of scrolling
const FLY = 0.66; // the flight ends here; Octo then talks
const GOLDEN = (137.508 * Math.PI) / 180;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep: eases in and out of the flight

// One colour per kind of paper, so the stream reads as a whole household.
const kinds = {
  cover: '#9d8cff', health: '#ff6fae', money: '#f5a524', vehicle: '#4cc2ff', home: '#4fd1a5',
} as const;

function useViewport() {
  const [size, setSize] = useState({ w: 1280, h: 800 });
  useEffect(() => {
    const read = () => setSize({ w: innerWidth, h: innerHeight });
    read();
    addEventListener('resize', read);
    return () => removeEventListener('resize', read);
  }, []);
  return size;
}

export function Meet() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { w, h } = useViewport();
  const wide = w >= 1024; // side by side only when there's room; stacked below
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const cam = useTransform(p, (v) => ease(clamp((v - LEAD) / (FLY - LEAD))) * DEPTH);
  const [line, setLine] = useState(0);
  const [arrived, setArrived] = useState(false);
  useMotionValueEvent(p, 'change', (v) => {
    setArrived(v > FLY - 0.01);
    setLine(Math.min(selfIntro.length - 1, Math.max(0, Math.floor(((v - FLY) / (1 - FLY)) * selfIntro.length))));
  });

  // The opening line fades as the flight starts.
  // "Peace of mind…" opens the section and lifts away as the flight starts.
  // "Just a tap away!" waits halfway down the tunnel and clears just before
  // Octo comes out of the dark.
  const leadOpacity = useTransform(p, (v) => clamp((LEAD + 0.03 - v) / 0.04));
  const leadScale = useTransform(p, (v) => 1 + clamp((v - LEAD + 0.02) / 0.05) * 0.25);
  const hintOpacity = useTransform(p, (v) => clamp((0.06 - v) / 0.03));
  const L2 = [0.3, 0.34, 0.44, 0.49]; // in, held, out
  const line2Opacity = useTransform(p, (v) => Math.min(clamp((v - L2[0]) / (L2[1] - L2[0])), clamp((L2[3] - v) / (L2[3] - L2[2]))));
  const line2Scale = useTransform(p, (v) => 0.86 + clamp((v - L2[0]) / (L2[3] - L2[0])) * 0.3);

  // Octo rides at the far end and arrives exactly when the flight ends.
  const octoZ = useTransform(cam, (c) => c - DEPTH);
  // He only comes out of the dark in the last stretch of the flight.
  const octoOpacity = useTransform(p, (v) => clamp((v - FLY * 0.62) / (FLY * 0.28)));
  const settle = (v: number) => clamp((v - FLY) / 0.06);
  const octoX = useTransform(p, (v) => (wide ? -w * 0.2 * settle(v) : 0));
  const octoY = useTransform(p, (v) => (wide ? 0 : -h * 0.16 * settle(v)));

  // He leans toward the cursor.
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 });
  const leanX = useTransform(mx, (v) => v * 30);
  const leanY = useTransform(my, (v) => v * 16);
  const leanR = useTransform(mx, (v) => v * 7);
  useEffect(() => {
    const move = (e: PointerEvent) => { mx.set(e.clientX / innerWidth - 0.5); my.set(e.clientY / innerHeight - 0.5); };
    addEventListener('pointermove', move);
    return () => removeEventListener('pointermove', move);
  }, [mx, my]);

  // Fetch his other moods early so each line swaps instantly.
  useEffect(() => { selfIntro.forEach((s) => { new Image().src = clips[s.clip]; }); }, []);

  const say = selfIntro[line];
  const showText = reduce || arrived;

  return (
    <section
      id="meet"
      ref={ref}
      aria-labelledby="meet-h"
      className="relative"
      style={{ height: reduce ? '100svh' : `${selfIntro.length * 80 + 400}vh` }}
    >
      <h2 id="meet-h" className="sr-only">Meet Octo. {selfIntro.map((s) => `${s.line} ${s.sub ?? ''}`).join(' ')}</h2>

      <div className="sticky top-0 isolate h-[100svh] overflow-hidden bg-[image:var(--stage)]" aria-hidden>
        <div className="aurora" />

        {/* The tunnel: rings and paper in 3D. */}
        {!reduce && (
          <div className="absolute inset-0" style={{ perspective: 900, perspectiveOrigin: '50% 50%' }}>
            <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
              {Array.from({ length: 7 }, (_, k) => <Ring key={k} k={k} cam={cam} />)}
              {tunnelCards.map((c, i) => <Paper key={c[0]} i={i} card={c} cam={cam} w={w} h={h} />)}
            </div>
          </div>
        )}

        {/* The opening line, before the flight. */}
        {!reduce && (
          <motion.p
            style={{ opacity: leadOpacity, scale: leadScale }}
            className="absolute inset-x-0 top-1/2 z-10 mx-auto max-w-5xl -translate-y-1/2 px-5 text-center text-[clamp(2.4rem,6.4vw,6rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
          >
            {tunnelLead[0]}
            <motion.span style={{ opacity: hintOpacity }} className="mt-6 block text-[15px] font-medium tracking-normal text-muted">Keep scrolling</motion.span>
          </motion.p>
        )}
        {!reduce && (
          <motion.p
            style={{ opacity: line2Opacity, scale: line2Scale }}
            className="absolute inset-x-0 top-1/2 z-10 mx-auto max-w-5xl -translate-y-1/2 px-5 text-center text-[clamp(2.4rem,6.4vw,6rem)] font-semibold leading-[1.02] tracking-[-0.045em]"
          >
            <span className="text-gradient">{tunnelLead[1]}</span>
          </motion.p>
        )}

        {/* Octo, waiting at the end of the tunnel. */}
        <div className="absolute inset-0" style={{ perspective: 900 }}>
          <motion.div
            style={reduce ? { x: wide ? -w * 0.2 : 0, y: wide ? 0 : -h * 0.16 } : { z: octoZ, x: octoX, y: octoY, opacity: octoOpacity }}
            className="absolute left-1/2 top-1/2 -ml-[min(23vh,36vw)] -mt-[min(23vh,36vw)] h-[min(46vh,72vw)] w-[min(46vh,72vw)]"
          >
            <div className="glow inset-[-18%]" />
            <motion.div style={{ x: leanX, y: leanY, rotate: leanR }} className="relative h-full w-full animate-float">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={say.clip}
                  src={clips[say.clip]}
                  alt=""
                  draggable={false}
                  initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full select-none object-contain drop-shadow-[0_40px_60px_rgb(0_0_0/0.45)]"
                />
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* What he says, once he has arrived. */}
        <div className="pointer-events-none absolute inset-x-0 bottom-[8vh] px-5 lg:inset-y-0 lg:left-1/2 lg:flex lg:items-center lg:px-0 lg:pr-[6vw]">
          <AnimatePresence>
            {showText && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left"
              >
                <Kicker id="meet" />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={line}
                    initial={{ opacity: 0, y: 26, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -26, filter: 'blur(8px)' }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className={`font-semibold leading-[1.02] tracking-[-0.045em] ${line === 0 ? 'text-[clamp(3rem,7.4vw,7rem)]' : 'text-[clamp(1.9rem,3.6vw,3.4rem)]'}`}>
                      {line === 0 ? (
                        <><CutReveal text="Hi. I’m" /> <span className="text-gradient">Octo.</span></>
                      ) : say.line}
                    </p>
                    {say.sub && <p className="mt-5 text-[18px] font-medium leading-snug text-muted md:text-[22px]">{say.sub}</p>}
                  </motion.div>
                </AnimatePresence>
                <div className="mt-8 flex justify-center gap-2 lg:justify-start">
                  {selfIntro.map((_, i) => (
                    <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === line ? 'w-8 bg-ink' : 'w-3 bg-ink/20'}`} />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

// One piece of household paper on the golden-angle spiral.
function Paper({ i, card, cam, w, h }: { i: number; card: (typeof tunnelCards)[number]; cam: MotionValue<number>; w: number; h: number }) {
  const [title, paper, needs, kind] = card;
  const a = i * GOLDEN;
  const r = Math.min(w, h) * (0.3 + (i % 3) * 0.055);
  const x = Math.cos(a) * r * (w > h ? 1.35 : 0.85);
  const y = Math.sin(a) * r * 0.85;
  const tilt = ((i * 37) % 24) - 12;
  const z = useTransform(cam, (c) => c - (i + 1) * GAP);
  // Faint in the distance, full in the middle, gone just before the lens.
  const opacity = useTransform(z, (v) => Math.min(clamp((v + 4600) / 1800), clamp((760 - v) / 300)));
  const color = kinds[kind];

  return (
    <motion.div
      style={{ x, y, z, opacity, rotate: tilt }}
      className="absolute left-1/2 top-1/2 -ml-[115px] -mt-[72px] w-[230px] rounded-[18px] border border-[var(--tcard-edge)] bg-[var(--tcard)] p-4 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)] will-change-transform"
    >
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{paper}</span>
      </div>
      <p className="mt-3 text-[19px] font-semibold leading-tight tracking-[-0.02em] text-ink">{title}</p>
      <div className="mt-3 space-y-1.5" aria-hidden>
        <span className="block h-1.5 w-[82%] rounded-full bg-ink/10" />
        <span className="block h-1.5 w-[58%] rounded-full bg-ink/10" />
      </div>
      <span className="mt-4 inline-block rounded-full px-2.5 py-1 text-[12px] font-semibold" style={{ background: `${color}22`, color }}>
        {needs}
      </span>
    </motion.div>
  );
}

// Faint rings that stream past, so the tunnel has walls.
function Ring({ k, cam }: { k: number; cam: MotionValue<number> }) {
  const SPAN = 1300;
  const z = useTransform(cam, (c) => ((c + k * SPAN) % (7 * SPAN)) - 6 * SPAN + 400);
  const opacity = useTransform(z, (v) => Math.min(clamp((v + 7000) / 3000), clamp((700 - v) / 500)) * 0.9);
  return (
    <motion.div
      style={{ z, opacity }}
      className="absolute left-1/2 top-1/2 -ml-[45vmax] -mt-[45vmax] h-[90vmax] w-[90vmax] rounded-full border border-ink/10"
    />
  );
}
