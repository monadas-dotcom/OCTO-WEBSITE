import { motion } from 'motion/react';

// Words rise out of a blur one after another (the 21st.dev "blur text" pattern).
export function BlurText({ text, className = '', delay = 0, step = 0.06 }: { text: string; className?: string; delay?: number; step?: number }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: '0.35em', filter: 'blur(12px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 0.8, delay: delay + i * step, ease: [0.22, 1, 0.36, 1] }}
        >
          {word + (i < text.split(' ').length - 1 ? ' ' : '')}
        </motion.span>
      ))}
    </span>
  );
}
