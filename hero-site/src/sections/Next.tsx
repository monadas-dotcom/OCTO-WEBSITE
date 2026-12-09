import { motion, useReducedMotion } from 'motion/react';
import { stages, stagesLead, stagesTitle } from '../content';
import { H, LEAD, Reveal } from '../components/Slide';

const EASE = [0.22, 1, 0.36, 1] as const;

// Where Octo is headed: three stages on one track. The first, live today, is
// lit in Octo's gradient; the track draws up to it as the section comes in,
// and the stages still to come wait on a dotted line, a little quieter.
export function Next() {
  const reduce = useReducedMotion();
  return (
    <section id="next" aria-labelledby="next-h" className="mx-auto max-w-7xl px-5 py-[16vh] md:px-8">
      <Reveal className="text-center">
        <h2 id="next-h" className={H}>
          {stagesTitle[0]} <span className="text-gradient whitespace-nowrap">{stagesTitle[1]}</span>
        </h2>
        <p className={`${LEAD} mx-auto mt-5 max-w-xl text-balance`}>{stagesLead}</p>
      </Reveal>

      {/* The track, on wide screens: a node above each card. */}
      <div aria-hidden className="relative mx-auto mt-16 hidden h-3 md:grid md:grid-cols-3 md:gap-5">
        <div className="absolute left-[16.67%] right-[16.67%] top-1/2 -translate-y-1/2 border-t-2 border-dotted border-ink/25" />
        <motion.div
          className="absolute left-[16.67%] top-1/2 h-[2px] w-[33.33%] origin-left -translate-y-1/2 bg-[image:var(--grad)] [mask-image:linear-gradient(90deg,#000_35%,transparent_95%)]"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
        />
        {stages.map(([name], i) => (
          <div key={name} className="relative flex justify-center">
            <span className={`relative h-3 w-3 rounded-full ${i === 0 ? 'bg-[image:var(--grad)]' : i === 1 ? 'border-2 border-ink/50 bg-paper' : 'border-2 border-line bg-paper'}`}>
              {i === 0 && !reduce && <span className="absolute inset-0 animate-ping rounded-full bg-[image:var(--grad)] opacity-60" />}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {stages.map(([name, when, body], i) => (
          <Reveal
            key={name}
            delay={0.15 + i * 0.1}
            className={`flex min-h-[320px] flex-col justify-between rounded-[32px] p-8 md:p-10 ${i === 0 ? 'ring-gradient' : 'card'}`}
          >
            <span className={`flex w-fit items-center gap-2 rounded-full px-3 py-1 text-[13px] font-semibold ${i === 0 ? 'bg-ink text-on-ink' : 'border border-line text-muted'}`}>
              {i === 0 && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[image:var(--grad)]" />}
              {when}
            </span>
            <div>
              <span className="block text-[13px] font-semibold tabular-nums tracking-[0.14em] text-muted">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={`mt-2 text-[clamp(2rem,3vw,2.8rem)] font-semibold leading-none tracking-[-0.04em] ${i === 0 ? '' : i === 1 ? 'text-ink/80' : 'text-ink/60'}`}>
                {i === 0 ? <span className="text-gradient">{name}</span> : name}
              </h3>
              <p className="mt-4 text-[17px] leading-relaxed text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
