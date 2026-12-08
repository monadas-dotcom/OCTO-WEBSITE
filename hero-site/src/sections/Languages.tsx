import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { clips } from '../clips';

// The languages Octo speaks (Hey ACKO app: lib/listening/gemini_voice_guide.dart).
const langs = [
  { hello: 'Hello', name: 'English' },
  { hello: 'नमस्ते', name: 'Hindi' },
  { hello: 'നമസ്കാരം', name: 'Malayalam' },
  { hello: 'வணக்கம்', name: 'Tamil' },
  { hello: 'ನಮಸ್ಕಾರ', name: 'Kannada' },
  { hello: 'Kya scene hai', name: 'Hinglish' },
];

export function Languages() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % langs.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="languages" className="px-4 py-[10vh] md:px-8">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 overflow-hidden rounded-[40px] bg-ink px-6 py-16 text-paper md:grid-cols-2 md:px-16 md:py-24">
        <div className="relative z-10">
          <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-paper/50">Speaks like you do</p>
          <div className="relative h-[1.15em] overflow-hidden text-[clamp(3rem,7vw,6rem)] font-medium leading-[1.1] tracking-[-0.03em]">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={i}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 whitespace-nowrap"
              >
                {langs[i].hello}
              </motion.span>
            </AnimatePresence>
          </div>
          <p className="mt-6 max-w-sm text-paper/60">
            English, Hindi, Malayalam, Tamil, Kannada — or a bit of everything. Switch mid-sentence; Octo keeps up.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {langs.map((l, n) => (
              <button
                key={l.name}
                onClick={() => setI(n)}
                className={`rounded-full border px-3 py-1 text-sm transition-colors ${n === i ? 'border-paper bg-paper text-ink' : 'border-paper/20 text-paper/60 hover:text-paper'}`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[420px]">
          <div className="absolute inset-[18%] rounded-full bg-white/10 blur-3xl" />
          <img src={clips.talk} alt="Octo talking" loading="lazy" className="relative h-full w-full object-contain" />
        </div>
      </div>
    </section>
  );
}
