import { motion } from 'motion/react';
import { clips, type ClipName } from '../clips';
import { Marquee } from '../components/Marquee';

const row1: [ClipName, string][] = [['celebrate', 'Proud'], ['hug', 'Warm'], ['idea', 'Curious'], ['cool', 'Unbothered'], ['music', 'Vibing'], ['sleep', 'Off duty'], ['gift', 'Generous']];
const row2: [ClipName, string][] = [['rain', 'There in a storm'], ['travel', 'Packed'], ['cozy', 'Cozy'], ['camera', 'Snapping'], ['care', 'Caring'], ['discover', 'Exploring'], ['peek', 'Sneaky']];

function Card({ clip, label }: { clip: ClipName; label: string }) {
  return (
    <motion.figure
      whileHover={{ y: -8, rotate: -1.5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      className="relative flex h-64 w-56 shrink-0 flex-col items-center justify-end overflow-hidden rounded-[28px] border border-line bg-white/60 md:h-72 md:w-64"
    >
      <img src={clips[clip]} alt="" loading="lazy" className="absolute inset-x-0 top-0 h-[85%] w-full object-contain" />
      <figcaption className="relative mb-4 rounded-full bg-paper px-3 py-1 text-sm font-medium">{label}</figcaption>
    </motion.figure>
  );
}

export function Moods() {
  return (
    <section id="moods" className="py-[14vh]">
      <div className="mx-auto mb-12 max-w-6xl px-5 md:px-8">
        <h2 className="max-w-xl text-[clamp(2rem,4.4vw,3.6rem)] font-medium leading-[1] tracking-[-0.035em]">
          Eight arms. <span className="font-serif font-normal italic">A lot of moods.</span>
        </h2>
        <p className="mt-4 max-w-md text-muted">He reacts to how the conversation is going, so talking to him feels like talking to someone.</p>
      </div>
      <div className="flex flex-col gap-4">
        <Marquee duration={50}>{row1.map(([c, l]) => <Card key={c} clip={c} label={l} />)}</Marquee>
        <Marquee duration={55} reverse>{row2.map(([c, l]) => <Card key={c} clip={c} label={l} />)}</Marquee>
      </div>
    </section>
  );
}
