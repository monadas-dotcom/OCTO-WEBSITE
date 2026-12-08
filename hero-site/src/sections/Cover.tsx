import { motion } from 'motion/react';
import { clips } from '../clips';
import { BlurText } from '../components/BlurText';

// The cover: one question on a black stage. Octo isn't introduced yet; only
// the top of his head peeks up from the bottom, lit from behind.
export function Cover() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-[26vh] pt-24 text-center">
      <div className="aurora" aria-hidden />

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mb-8 text-[15px] font-semibold text-muted md:text-[17px]"
      >
        ACKO · ACKATHON 2026
      </motion.p>

      <h1 className="max-w-6xl text-[clamp(3rem,8.6vw,8.4rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
        <BlurText text="Why would you want an" delay={0.4} />{' '}
        <motion.span
          className="text-gradient inline-block"
          initial={{ opacity: 0, y: '0.3em', filter: 'blur(14px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1.1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          octopus on demand?
        </motion.span>
      </h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="mt-8 max-w-xl text-[19px] font-medium leading-[1.42] text-muted md:text-[22px]"
      >
        Meet Octo, ACKO’s personal assistant for your household’s insurance and yearly bills.
      </motion.p>

      {/* The top of his head, peeking, lit from behind. */}
      <motion.div
        initial={{ y: '70%' }}
        animate={{ y: '40%' }}
        transition={{ delay: 1.8, type: 'spring', stiffness: 50, damping: 12 }}
        className="pointer-events-none absolute bottom-0 left-1/2 h-[min(42vh,70vw)] w-[min(42vh,70vw)] -translate-x-1/2"
      >
        <div className="glow inset-[-10%]" />
        <img src={clips.peek} alt="" className="relative h-full w-full object-contain" />
      </motion.div>
    </section>
  );
}
