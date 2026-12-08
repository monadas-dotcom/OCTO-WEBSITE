import { stages, stagesNote } from '../content';
import { H, Kicker, Reveal } from '../components/Slide';

// Where this goes: ACKO's three goals. Today's is edged in Octo's gradient.
export function Next() {
  return (
    <section id="next" aria-labelledby="next-h" className="mx-auto max-w-7xl px-5 py-[16vh] md:px-8">
      <Reveal className="text-center">
        <Kicker id="next" center />
        <h2 id="next-h" className={H}>
          Insurance first.<br /><span className="text-gradient">Then the whole year.</span>
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {stages.map(([name, when, body], i) => (
          <Reveal
            key={name}
            delay={i * 0.1}
            className={`flex min-h-[340px] flex-col justify-between rounded-[32px] p-8 md:p-10 ${i === 0 ? 'ring-gradient' : 'card'}`}
          >
            <span className={`w-fit rounded-full px-3 py-1 text-[13px] font-semibold ${i === 0 ? 'bg-ink text-on-ink' : 'border border-line text-muted'}`}>{when}</span>
            <div>
              <h3 className={`text-[clamp(2rem,3vw,2.8rem)] font-semibold leading-none tracking-[-0.04em] ${i === 0 ? '' : 'text-ink/70'}`}>
                {i === 0 ? <span className="text-gradient">{name}</span> : name}
              </h3>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">{body}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-5 text-center text-xs text-muted">{stagesNote}</p>
    </section>
  );
}
