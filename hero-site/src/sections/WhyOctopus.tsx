import { motion } from 'motion/react';
import { octopusFacts, octopusNote, yearly } from '../content';
import { H, Kicker, LEAD, Reveal } from '../components/Slide';

// Why an octopus: a household has eight once-a-year things to hold, and an
// octopus has eight arms. The tasks orbit a glowing 8; then three facts.
// On its own trivia page it shows all six facts.
export function WhyOctopus({ all = false }: { all?: boolean }) {
  const facts = all ? octopusFacts : octopusFacts.slice(0, 3);
  return (
    <section id="octopus" aria-labelledby="octopus-h" className="mx-auto max-w-7xl px-5 py-[12vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="octopus" center />
        <h2 id="octopus-h" className={H}>
          Eight things to hold.<br /><span className="text-gradient">Eight arms.</span>
        </h2>
        <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>
          Every household juggles the same once-a-year tasks, each with its own date, provider and paperwork. An octopus is built for exactly that.
        </p>
      </Reveal>

      {/* The eight tasks orbiting a glowing 8. */}
      <div className="relative mx-auto mt-16 aspect-square w-full max-w-[640px]" aria-hidden>
        <div className="glow inset-[18%]" />
        <div className="absolute inset-[7%] rounded-full border border-line" />
        <div className="absolute inset-[24%] rounded-full border border-line" />
        <span className="absolute inset-0 flex items-center justify-center text-[clamp(9rem,24vw,17rem)] font-semibold leading-none tracking-[-0.06em]">
          <span className="text-gradient">8</span>
        </span>
        <motion.div className="absolute inset-0" animate={{ rotate: 360 }} transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}>
          {yearly.map((y, i) => {
            const a = (i / yearly.length) * Math.PI * 2 - Math.PI / 2;
            return (
              <div key={y} className="absolute" style={{ left: `${50 + Math.cos(a) * 43}%`, top: `${50 + Math.sin(a) * 43}%` }}>
                <motion.span
                  animate={{ rotate: -360 }}
                  transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
                  className="block -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-glass px-4 py-2 text-[13px] font-medium text-ink backdrop-blur-md md:text-[15px]"
                >
                  {y}
                </motion.span>
              </div>
            );
          })}
        </motion.div>
      </div>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {facts.map(([n, title, , fit], i) => (
          <Reveal key={title} delay={i * 0.08} className="card flex min-h-[320px] flex-col justify-between p-8 md:p-10">
            <span className="text-gradient text-[clamp(4rem,6vw,5.6rem)] font-semibold leading-none tracking-[-0.05em]">{n}</span>
            <div>
              <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.025em]">{title}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">{fit}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-muted">{octopusNote}</p>
    </section>
  );
}
