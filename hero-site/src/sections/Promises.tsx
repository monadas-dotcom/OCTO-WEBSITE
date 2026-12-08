import { motion } from 'motion/react';

// What Octo is told to always do (Hey ACKO app: lib/listening/gemini_voice_guide.dart).
const promises = [
  { n: '01', title: 'Says he’s an AI.', body: 'Ask him and he’ll tell you straight. No pretending to be a person.' },
  { n: '02', title: 'Never makes things up.', body: 'No invented prices, dates or cover. If he doesn’t know, he says so.' },
  { n: '03', title: 'Never rushes you.', body: 'No fake urgency, no pushy upsell. One question at a time.' },
  { n: '04', title: 'Acts only with your OK.', body: 'He suggests. You decide. Nothing happens without your say-so.' },
];

export function Promises() {
  return (
    <section id="promise" className="mx-auto max-w-6xl px-5 py-[12vh] md:px-8">
      <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <h2 className="max-w-lg text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1] tracking-[-0.035em]">
          Cute, <span className="font-serif font-normal italic">but honest.</span>
        </h2>
        <p className="max-w-sm text-muted">A friend is only useful if you can trust them. These are the rules Octo lives by.</p>
      </div>
      <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p, i) => (
          <motion.div
            key={p.n}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="group flex min-h-[240px] flex-col justify-between bg-paper p-7 transition-colors hover:bg-white"
          >
            <span className="font-serif text-2xl italic text-muted transition-colors group-hover:text-ink">{p.n}</span>
            <div>
              <h3 className="text-xl font-medium tracking-[-0.02em]">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
