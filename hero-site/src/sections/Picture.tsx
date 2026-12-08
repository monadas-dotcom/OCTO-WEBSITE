import { motion } from 'motion/react';
import { clips } from '../clips';
import { picture, pictureVerdict } from '../content';
import { H, Kicker, LEAD, Reveal } from '../components/Slide';

// The whole picture: the five parts of a household Octo understands, then
// what that lets him say: what needs attention, and what can wait.
export function Picture() {
  return (
    <section id="picture" aria-labelledby="picture-h" className="mx-auto max-w-7xl px-5 py-[18vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="picture" center />
        <h2 id="picture-h" className={H}>
          Your household,<br /><span className="text-gradient">seen as a whole.</span>
        </h2>
        <p className={`mx-auto mt-6 max-w-2xl ${LEAD}`}>
          Octo puts together your family, vehicles, money, insurance coverage and goals, so nothing is handled on its own.
        </p>
      </Reveal>

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {picture.map((t, i) => (
          <motion.article
            key={t.name}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.8, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="card group flex flex-col items-center p-7 text-center sm:last:col-span-2 lg:last:col-span-1"
          >
            <div className="relative aspect-square w-[72%] max-w-[180px]">
              <div className="glow inset-[-4%] opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
              <img src={clips[t.clip]} alt="" loading="lazy" className="relative h-full w-full object-contain transition-transform duration-700 ease-out group-hover:-translate-y-1.5" />
            </div>
            <h3 className="mt-4 text-[22px] font-semibold tracking-[-0.025em]">{t.name}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.body}</p>
          </motion.article>
        ))}
      </div>

      {/* What the whole picture lets Octo tell you. */}
      <Reveal className="ring-gradient card mx-auto mt-16 max-w-3xl p-8 md:p-12">
        <p className="text-[17px] font-semibold"><span className="text-gradient">Your household at a glance</span></p>
        <p className="mt-3 text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.08] tracking-[-0.035em]">What needs attention, and what can wait.</p>
        <ul className="mt-8 divide-y divide-line">
          {pictureVerdict.map(([tag, item]) => (
            <li key={item} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span className="text-[17px] font-medium">{item}</span>
              <span className={`shrink-0 text-[14px] font-semibold ${tag === 'Can wait' ? 'text-muted' : 'text-gradient'}`}>{tag}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[13px] text-muted">An example of what Octo might show.</p>
      </Reveal>
    </section>
  );
}
