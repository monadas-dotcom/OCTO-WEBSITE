import { motion } from 'motion/react';
import { clips } from '../clips';
import { jobs } from '../content';
import { H, Kicker, LEAD, Reveal } from '../components/Slide';

// The four jobs as a bento grid: each card is lit around Octo in the costume
// for that job. Wide and narrow cards alternate, row by row.
const spans = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7'];

export function Jobs() {
  return (
    <section id="jobs" aria-labelledby="jobs-h" className="mx-auto max-w-7xl px-5 py-[18vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="jobs" center />
        <h2 id="jobs-h" className={H}>
          When you say go,<br /><span className="text-gradient">Octo gets it done.</span>
        </h2>
        <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>Octo advises, acts, advocates and remembers, for everyone in the household. Only with your OK.</p>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-12">
        {jobs.map((j, i) => (
          <motion.article
            key={j.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.9, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className={`card group relative flex min-h-[600px] flex-col overflow-hidden p-8 md:p-10 ${spans[i]}`}
          >
            <div className="relative z-10">
              <p className="text-[17px] font-semibold"><span className="text-gradient">{j.name}</span></p>
              <h3 className="mt-3 max-w-md text-[clamp(1.8rem,2.8vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{j.title}</h3>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">{j.body}</p>
            </div>

            <div className="relative mt-auto flex items-end justify-between gap-6 pt-8">
              <ul className="relative z-10 space-y-2.5 text-[15px] text-ink/80">
                {j.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <span className="h-1 w-1 shrink-0 rounded-full bg-[#ff6fae]" />{pt}
                  </li>
                ))}
              </ul>
              <div className="relative -mb-6 -mr-6 aspect-square w-[46%] max-w-[300px] shrink-0">
                <div className="glow inset-[-6%] opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
                <img
                  src={clips[j.clip]}
                  alt=""
                  loading="lazy"
                  className="relative h-full w-full object-contain transition-transform duration-700 ease-out group-hover:-translate-y-2 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
