import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { slides } from '../content';

// The coloured eyebrow above a slide's heading, Apple-style.
export function Kicker({ id, center = false }: { id: (typeof slides)[number]['id']; center?: boolean; dark?: boolean }) {
  const label = slides.find((s) => s.id === id)?.label;
  return (
    <p className={`mb-5 text-[15px] font-semibold md:text-[17px] ${center ? 'text-center' : ''}`}>
      <span className="text-gradient">{label}</span>
    </p>
  );
}

// Shared type sizes, so every slide speaks at the same volume.
export const H = 'text-[clamp(2.6rem,6.2vw,5.8rem)] font-semibold leading-[1.02] tracking-[-0.045em]';
export const LEAD = 'text-[19px] font-medium leading-[1.42] text-muted md:text-[22px]';

// Letters rise out of a mask one after another (the "vertical cut reveal" pattern).
export function CutReveal({ text, delay = 0, className = '' }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, w, words) => (
        <span key={w} aria-hidden className="inline-flex overflow-hidden pb-[0.12em] align-bottom">
          {[...word].map((ch, c) => (
            <motion.span
              key={c}
              className="inline-block"
              initial={{ y: '110%' }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 190, damping: 22, delay: delay + (w * 4 + c) * 0.025 }}
            >
              {ch}
            </motion.span>
          ))}
          {w < words.length - 1 && <span className="inline-block w-[0.26em]" />}
        </span>
      ))}
    </span>
  );
}

// Words in [brackets] are set in gradient text.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith('[') ? (
          <span key={i} className="text-gradient">{part.slice(1, -1)}</span>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

// Fades and lifts its children in once, when they scroll into view.
export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10%' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
