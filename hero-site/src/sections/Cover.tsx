import { motion } from 'motion/react';
import { BlurText } from '../components/BlurText';
import { hero } from '../content';

// The hero is the problem statement and nothing else. Octo stays out of
// sight until the problem has been told in full and the "what if" questions
// have been asked.
export function Cover() {
  const [before, mark] = hero.title.split(/\[|\]/);

  return (
    <section id="top" aria-labelledby="top-h" className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 py-24 text-center">
      <div className="aurora" aria-hidden />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mb-8 text-[15px] font-semibold text-muted md:text-[17px]"
      >
        ACKO · ACKATHON 2026
      </motion.p>

      <h1 id="top-h" aria-label={hero.title.replace(/[[\]\n]/g, ' ').replace(/\s+/g, ' ')} className="text-[clamp(2.6rem,7vw,7.4rem)] font-semibold leading-[1.02] tracking-[-0.05em]">
        {/* A \n in the title is a line break. */}
        {before.trim().split('\n').map((ln, i, all) => (
          <span key={i} className="md:whitespace-nowrap">
            <BlurText text={ln.trim()} delay={0.35 + i * 0.3} step={0.05} />
            {i < all.length - 1 && <br />}
          </span>
        ))}{' '}
        <motion.span
          className="text-gradient inline-block"
          initial={{ opacity: 0, y: '0.3em', filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        >
          {mark}
        </motion.span>
      </h1>

      {/* A quiet cue to keep scrolling. */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 text-[13px] font-medium text-muted"
        aria-hidden
      >
        Scroll
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}
