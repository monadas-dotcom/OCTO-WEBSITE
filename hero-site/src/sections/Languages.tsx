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
    <section id="languages" aria-labelledby="lang-h" className="px-5 py-[8vh] md:px-8">
      <div className="card relative isolate mx-auto grid max-w-7xl items-center gap-10 overflow-hidden px-6 py-16 md:grid-cols-2 md:px-16 md:py-24">
        <div className="aurora" aria-hidden />
        <div className="relative z-10">
          <p id="lang-h" className="mb-5 text-[17px] font-semibold"><span className="text-gradient">Speaks like you do</span></p>
          <div className="relative h-[1.2em] overflow-hidden text-[clamp(3rem,7.4vw,6.8rem)] font-semibold leading-[1.1] tracking-[-0.045em]">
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
          <p className="mt-6 max-w-md text-[19px] font-medium leading-[1.42] text-muted">
            English, Hindi, Malayalam, Tamil, Kannada, or a bit of everything. Switch mid-sentence; Octo keeps up.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {langs.map((l, n) => (
              <button
                key={l.name}
                type="button"
                onClick={() => setI(n)}
                className={`min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors ${n === i ? 'border-ink bg-ink text-on-ink' : 'border-line text-muted hover:text-ink'}`}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[460px]">
          <div className="glow inset-[10%]" />
          <img src={clips.talk} alt="Octo talking" loading="lazy" className="relative h-full w-full object-contain" />
        </div>
      </div>
    </section>
  );
}
