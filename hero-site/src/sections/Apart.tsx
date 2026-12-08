import { motion } from 'motion/react';
import { clips } from '../clips';
import { compare, compareNote } from '../content';
import { H, Kicker, Reveal } from '../components/Slide';

// Where ACKO stands apart: a two-column comparison in the style of a
// "compare models" page, with Octo's column lit and edged in his gradient.
export function Apart() {
  return (
    <section id="apart" aria-labelledby="apart-h" className="mx-auto max-w-7xl px-5 py-[18vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="apart" center />
        <h2 id="apart-h" className={H}>
          They built agents for tasks.<br /><span className="text-gradient">ACKO built one for your household.</span>
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        <div className="card p-8 md:p-10">
          <p className="text-[15px] font-semibold text-muted">Other agents</p>
          <p className="mt-2 text-[28px] font-semibold tracking-[-0.03em] text-muted">Grok Bot, Muse, Cue, Dots</p>
          <dl className="mt-8">
            {compare.map(([topic, other], i) => (
              <motion.div key={topic} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="border-t border-line py-5">
                <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted/70">{topic}</dt>
                <dd className="mt-1.5 text-[18px] text-muted">{other}</dd>
              </motion.div>
            ))}
          </dl>
        </div>

        <div className="ring-gradient relative isolate overflow-hidden rounded-[32px] p-8 md:p-10">
          <div className="glow -right-16 -top-16 h-72 w-72" />
          <img src={clips.cool} alt="" loading="lazy" className="absolute right-4 top-4 h-28 w-28 object-contain md:h-36 md:w-36" />
          <p className="text-[15px] font-semibold"><span className="text-gradient">Octo, by ACKO</span></p>
          <p className="mt-2 text-[28px] font-semibold tracking-[-0.03em]">Built for your household</p>
          <dl className="mt-8">
            {compare.map(([topic, , octo], i) => (
              <motion.div key={topic} initial={{ opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="border-t border-line py-5">
                <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-muted">{topic}</dt>
                <dd className="mt-1.5 text-[18px] font-medium">{octo}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-muted">{compareNote}</p>
    </section>
  );
}
