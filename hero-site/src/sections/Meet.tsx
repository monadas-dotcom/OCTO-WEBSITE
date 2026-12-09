import {
  AnimatePresence, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform,
  type MotionValue,
} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../clips';
import { hush, say, tone } from '../sound';
import { tunnelCards, tunnelLead } from '../content';

// Octo's entrance, after the 21st.dev "Perspective Tunnel Hero" pattern
// (MIT): a 3D fly-through where cards burst out of a golden-angle tunnel
// toward the camera as you scroll. Here the cards are the household's own
// paperwork, every renewal notice, lab report and bill, and they rush past
// you until the tunnel empties and Octo is waiting at the end of it.
// He arrives like a film poster: a flash, a bounce, and his name rising
// behind him in giant grey letters. Then it's all about him.

const GAP = 520; // depth between cards, px
const N = tunnelCards.length;
const DEPTH = (N + 2) * GAP + 600; // how far the camera travels: past the last card, to Octo
const LEAD = 0.12; // the opening lines own the first stretch of scrolling
const FLY = 0.66; // the flight ends here; the reveal follows
// After he lands, he runs through a few moods as you keep scrolling.
const MOODS: { at: number; clip: keyof typeof clips }[] = [
  { at: 0, clip: 'celebrate' }, { at: 0.75, clip: 'talk' }, { at: 0.83, clip: 'idea' }, { at: 0.91, clip: 'hug' },
];
const GOLDEN = (137.508 * Math.PI) / 180;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ease = (t: number) => t * t * (3 - 2 * t); // smoothstep: eases in and out of the flight
const seg = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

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
  const wide = w >= 1024; // he grows more where there's room
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const cam = useTransform(p, (v) => ease(clamp((v - LEAD) / (FLY - LEAD))) * DEPTH);
  // Which mood he's in.
  const [mood, setMood] = useState(0);
  const last = useRef(0);
  useMotionValueEvent(p, 'change', (v) => {
    setMood(MOODS.filter((m) => v >= m.at).length - 1);
    // Sound, on the way down only: a rush of air into the tunnel, then a
    // chime and his hello as he lands.
    const was = last.current;
    last.current = v;
    if (was < LEAD && v >= LEAD) tone('whoosh');
    // His hello plays as his screen comes in, every time; scrolling back up
    // into the tunnel stops it.
    if (was < FLY && v >= FLY) { tone('chime'); say('hi'); }
    if (was >= FLY - 0.02 && v < FLY - 0.02) hush();
  });

  // The opening line fades as the flight starts.
  // "Peace of mind…" opens the section and lifts away as the flight starts.
  // "In your pocket!" waits halfway down the tunnel and clears just before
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
  // A bounce as he lands, and a flash of light behind him.
  // He also grows to take the stage in front of his name.
  const big = wide ? 1.45 : 1.25;
  const pop = useTransform(p, (v) => (1 + (big - 1) * ease(seg(v, FLY - 0.01, FLY + 0.04))) * (1 + 0.12 * Math.sin(Math.PI * seg(v, FLY - 0.01, FLY + 0.035))));
  const flash = useTransform(p, (v) => 0.75 * Math.sin(Math.PI * seg(v, FLY - 0.02, FLY + 0.025)));
  const rays = useTransform(p, (v) => (reduce ? 0.7 : seg(v, FLY - 0.01, FLY + 0.04) * 0.7));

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

  // Fetch his other moods early so each one swaps instantly.
  useEffect(() => { MOODS.forEach((m) => { new Image().src = clips[m.clip]; }); }, []);

  // He celebrates as he lands, then moves through his moods.
  const clip = MOODS[reduce ? 1 : mood].clip;

  return (
    <section
      id="meet"
      ref={ref}
      aria-labelledby="meet-h"
      className="relative"
      style={{ height: reduce ? '100svh' : '820vh' }}
    >
      <h2 id="meet-h" className="sr-only">Meet Octo.</h2>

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

        {/* Rays turning slowly behind him once he lands. */}
        <motion.div style={{ opacity: rays }} className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="h-[160vmax] w-[160vmax] shrink-0 animate-[spin_60s_linear_infinite] rounded-full bg-[repeating-conic-gradient(from_0deg,var(--glow-a)_0deg_5deg,transparent_5deg_18deg)] opacity-40 [mask-image:radial-gradient(circle,black_8%,transparent_55%)] motion-reduce:animate-none" />
        </motion.div>

        {/* His name, rising behind him in giant grey letters. */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <p className="flex select-none text-[clamp(8rem,31vw,32rem)] font-bold leading-[0.8] tracking-[-0.07em]">
            {'OCTO'.split('').map((ch, i) => <Letter key={i} ch={ch} i={i} p={p} reduce={!!reduce} />)}
          </p>
        </div>

        {/* Octo, waiting at the end of the tunnel. */}
        <div className="absolute inset-0" style={{ perspective: 900 }}>
          <motion.div
            style={reduce ? { scale: big } : { z: octoZ, opacity: octoOpacity, scale: pop }}
            className="absolute left-1/2 top-1/2 -ml-[min(23vh,36vw)] -mt-[min(23vh,36vw)] h-[min(46vh,72vw)] w-[min(46vh,72vw)]"
          >
            <div className="glow inset-[-18%]" />
            <motion.div style={{ x: leanX, y: leanY, rotate: leanR }} className="relative h-full w-full animate-float">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.img
                  key={clip}
                  src={clips[clip]}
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

        {/* The flash as he lands. */}
        {!reduce && (
          <motion.div style={{ opacity: flash }} className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,white_0%,rgb(255_255_255/0.6)_25%,transparent_65%)] mix-blend-screen" />
        )}

      </div>
    </section>
  );
}

// One letter of his name, rising from below in turn.
function Letter({ ch, i, p, reduce }: { ch: string; i: number; p: MotionValue<number>; reduce: boolean }) {
  const t = useTransform(p, (v) => (reduce ? 1 : seg(v, FLY + 0.005 + i * 0.012, FLY + 0.045 + i * 0.012)));
  const y = useTransform(t, (k) => `${(1 - k) * 70}%`);
  const opacity = useTransform(t, (k) => k);
  const rotate = useTransform(t, (k) => (1 - k) * (i % 2 ? 8 : -8));
  return <motion.span style={{ y, opacity, rotate }} className="inline-block text-ink/[0.13]">{ch}</motion.span>;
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
  // They fade out as the flight ends, so nothing outlines Octo's reveal.
  const opacity = useTransform([z, cam], ([v, c]: number[]) =>
    Math.min(clamp((v + 7000) / 3000), clamp((700 - v) / 500)) * 0.9 * clamp((DEPTH - c) / (GAP * 3)));
  return (
    <motion.div
      style={{ z, opacity }}
      className="absolute left-1/2 top-1/2 -ml-[45vmax] -mt-[45vmax] h-[90vmax] w-[90vmax] rounded-full border border-ink/10"
    />
  );
}
