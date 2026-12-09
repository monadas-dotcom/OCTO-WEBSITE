import policy from '@assets/character/stills/c-policy-advisor.webp';
import work from '@assets/character/stills/m-work.webp';
import support from '@assets/character/stills/c-chat-support.webp';
import idea from '@assets/character/stills/m-idea.webp';
import { clips } from '../clips';
// Looping cuts of the costume / prop part only, so the outfit always shows.
import policyLoop from '@assets/character/clips/costume_policy-advisor-loop.webp';
import ideaLoop from '@assets/character/clips/moment_idea-loop.webp';
import { CardDeal, type DealCard } from '../components/ui/card-deal';
import { jobs, pillars, pillarsLead, pillarsTitle } from '../content';
import { H } from '../components/Slide';

// Where ACKO stands apart, on Octo's four pillars: Advise, Act, Advocate,
// Remember. Sits in the story after the film, before the close.
//
// Built on Card Deal (21st.dev, in components/ui/card-deal.tsx): "Built for
// your household" starts big and centred, then shrinks and rises to the top as
// you scroll, while the four pillars are dealt in one by one, curling in from the lower corners. The
// cards stay white (dark in the dark theme) the whole way, with no colour
// fill, over a still violet light.
//
// Octo as policy advisor, at work on his laptop, in a support headset, and
// with his idea bulb. Each card face is drawn about fifty times while it
// curls (one copy per strip), so in flight the Octos are sharp stills. Once
// all four cards are down (CardDeal sets data-landed), the flat face swaps
// each still for its moving clip; see .deal-clip in index.css. In the light
// theme the pictures are multiplied into the card, so no pale square shows.

const STILLS: Record<string, string> = { Advise: policy, Act: work, Advocate: support, Remember: idea };
const CLIPS: Record<string, string> = { Advise: policyLoop, Act: clips.work, Advocate: clips.support, Remember: ideaLoop };
// The headset still has more space round Octo than the others, so it's drawn larger to match.
const SCALE: Record<string, string> = { Advocate: 'scale-[1.35]' };

const CARDS: DealCard[] = pillars.map(([name, octo]) => {
  const n = jobs.find((j) => j.name === name)?.n ?? '';
  return {
    label: `${name}. ${octo}`,
    // The card is the container, so cqw and cqh measure the whole card.
    content: (
      <div className="relative h-full w-full bg-[var(--deal-bg,var(--tcard))] text-[var(--deal-ink,var(--ink))] shadow-[inset_0_0_0_1px_var(--tcard-edge)] [container-type:size]">
        <div className="absolute right-[3cqw] top-[4cqh] aspect-square h-[42cqh] select-none [.light_&]:mix-blend-multiply">
          <img src={STILLS[name]} alt="" draggable={false} className={`deal-still h-full w-full object-contain ${SCALE[name] ?? ''}`} />
          <img src={CLIPS[name]} alt="" draggable={false} className="deal-clip absolute inset-0 h-full w-full scale-[1.5] object-contain" />
        </div>
        <div className="flex h-full flex-col justify-between p-[5.5cqw]">
          {/* The pillar's name, as the card's big heading. */}
          <div>
            <span className="block text-[max(2.2cqw,11px)] font-semibold tabular-nums tracking-[0.14em] text-[var(--deal-mute,var(--muted))]">{n}</span>
            <span className="text-gradient mt-[0.6cqw] block text-[max(8.4cqw,34px)] font-semibold leading-[1] tracking-[-0.045em]">{name}</span>
          </div>
          <div>
            <p className="max-w-[86%] text-[max(4cqw,16px)] font-semibold leading-[1.18] tracking-[-0.025em]">{octo}</p>
          </div>
        </div>
      </div>
    ),
  };
});

export function Apart() {
  return (
    <CardDeal
      id="apart"
      aria-labelledby="apart-h"
      cards={CARDS}
      columns={2}
      aspect={0.56}
      radius={28}
      length={3.5}
      fill={false}
      glow="#7b5cff"
      follow={false}
      shade="#1a0b2e"
      curl={100}
      headroom={0.2}
      footroom={0.12}
    >
      <div className="absolute inset-0 bg-paper" />

      {/* Octo's colours bloom up from below as the cards land. */}
      <div
        aria-hidden
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={{ opacity: 'calc(var(--form) * 0.55)', translate: '0 calc((1 - var(--form)) * 18svh)' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_100%,#ffd3b8_0%,#ff8fc0_18%,#c77dff_36%,#7b5cff_52%,transparent_80%)]" />
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[22svh] bg-gradient-to-b from-transparent to-paper" style={{ opacity: 'clamp(0, (var(--form) - 0.5) * 2, 1)' }} />

      {/* The section's heading. It starts big and centred; as you scroll (the first
        ~14% of the deal, --hp 0 → 1) it shrinks and rises to sit above the grid
        while the cards come in. It also moves up with a phone's stack (--pan). */}
      <div
        className="pointer-events-none absolute inset-x-0 px-5 text-center"
        style={{
          ['--hp' as string]: 'clamp(0, var(--p) * 7, 1)',
          top: 'calc(50% - var(--hp) * (50% - 5svh))',
          translate: '0 calc(-50% * (1 - var(--hp)) - var(--pan) * 1px)',
          scale: 'calc(1 - var(--hp) * 0.5)',
          transformOrigin: '50% 0',
        }}
      >
        <h2 id="apart-h" className={`${H} text-gradient text-balance pb-[0.08em]`}>{pillarsTitle}</h2>
        <p className="mt-[0.6em] text-[clamp(1.5rem,2.2vw,2rem)] font-medium tracking-[-0.02em] text-muted">{pillarsLead}</p>
      </div>
    </CardDeal>
  );
}
