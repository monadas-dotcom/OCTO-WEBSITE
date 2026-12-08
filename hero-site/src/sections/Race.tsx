import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { clips } from '../clips';
import { launches, launchNote, oneWeek } from '../content';
import { H, Kicker, LEAD, Reveal } from '../components/Slide';

// Eight weeks: four personal agents launch, two with a character for a face
// (Meta's Muse, OpenAI's Dots). One week: ACKO's face becomes Octo.
export function Race() {
  const [active, setActive] = useState(1);
  return (
    <section id="race" aria-labelledby="race-h" className="px-5 py-[18vh] md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <Kicker id="race" center />
          <h2 id="race-h" className={H}>
            Eight weeks.<br /><span className="text-gradient">Four personal agents.</span>
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>
            Between August and September 2026, xAI, Meta, Manus and OpenAI each shipped a personal agent. Two of them came with a character as their face.
          </p>
        </Reveal>

        {/* Expand on hover (after Skiper UI's skiper52, written here). */}
        <div className="mt-16 flex flex-col gap-3 md:h-[560px] md:flex-row">
          {launches.map((a, i) => (
            <Strip key={a.name} a={a} open={i === active} onOpen={() => setActive(i)} />
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-muted">{launchNote}</p>

        {/* One week */}
        <Reveal className="ring-gradient relative isolate mt-[16vh] grid items-center gap-10 overflow-hidden rounded-[40px] px-6 py-14 md:grid-cols-[1.15fr_1fr] md:px-16 md:py-20">
          <div className="aurora" aria-hidden />
          <div>
            <p className="text-[17px] font-semibold text-muted">And then, at ACKO</p>
            <p className="mt-3 text-[clamp(2.8rem,6.4vw,6rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
              One week.<br /><span className="text-gradient">ACKO got a face.</span>
            </p>
            <ul className="mt-8 space-y-3">
              {oneWeek.map((o) => (
                <li key={o} className="flex items-center gap-3 text-[17px] text-ink/85">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff6fae]" />{o}
                </li>
              ))}
            </ul>

            {/* 8 weeks vs 1, as two big counters. */}
            <div className="mt-12 grid grid-cols-2 gap-4">
              <div className="card p-6">
                <p className="text-[clamp(3rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.05em] text-muted"><Count to={8} /></p>
                <p className="mt-2 text-[15px] text-muted">weeks · four launches</p>
              </div>
              <div className="card p-6">
                <p className="text-gradient text-[clamp(3rem,5vw,4.4rem)] font-semibold leading-none tracking-[-0.05em]"><Count to={1} /></p>
                <p className="mt-2 text-[15px] text-ink/85">week · Octo</p>
              </div>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div className="glow inset-[6%]" />
            <img src={clips.celebrate} alt="Octo celebrating" loading="lazy" className="relative h-full w-full object-contain" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Counts up from zero once it's on screen (an "animated number").
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => String(Math.round(n)));
  useEffect(() => {
    if (!inView) return;
    const c = animate(v, to, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [inView, to, v]);
  return <motion.span ref={ref}>{text}</motion.span>;
}

function Strip({ a, open, onOpen }: { a: (typeof launches)[number]; open: boolean; onOpen: () => void }) {
  return (
    <motion.button
      type="button"
      layout
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onClick={onOpen}
      aria-expanded={open}
      transition={{ type: 'spring', stiffness: 200, damping: 28 }}
      className={`group relative min-h-[120px] overflow-hidden rounded-[32px] border border-white/10 bg-paper-2 text-left text-white outline-none focus-visible:ring-2 focus-visible:ring-white ${
        open ? 'min-h-[440px] md:min-h-0 md:flex-[3.2]' : 'md:flex-1'
      }`}
    >
      <img
        src={a.img}
        alt=""
        loading="lazy"
        style={{ objectPosition: a.pos }}
        className={`absolute inset-0 h-full w-full object-cover transition-[filter,opacity] duration-500 ${open ? 'opacity-100' : 'opacity-50 grayscale'}`}
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      <span className="absolute left-4 top-4 flex gap-2">
        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-black">{a.date}</span>
        {a.face && <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">Has a face</span>}
      </span>
      <span className="absolute inset-x-0 bottom-0 block p-6 md:p-7">
        <span className="block text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">
          {a.name} <span className="text-white/55">· {a.maker}</span>
        </span>
        <motion.span initial={false} animate={{ opacity: open ? 1 : 0, height: open ? 'auto' : 0 }} className="block overflow-hidden">
          <span className="mt-2 block max-w-md text-[16px] leading-relaxed text-white/75">{a.what}</span>
          <span className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-white/20 px-2.5 py-1">{a.access}</span>
            <span className="rounded-full border border-white/20 px-2.5 py-1">{a.price}</span>
          </span>
        </motion.span>
      </span>
    </motion.button>
  );
}
