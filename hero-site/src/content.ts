// All the words for the Octo intro deck, in one place.
// Stories come from the parent Octo site (../js/content.js): the problem,
// the four jobs, the octopus facts, the agent launches and the comparison.
// Product points: ACKO Personal Insurance Agent one-pager (4 Dec 2026).
// Competitor facts: Octo pitch draft (7 Dec 2026), from public sources.
import type { ClipName } from './clips';
import grok from '@assets/agents/grok.webp';
import muse from '@assets/agents/muse.webp';
import cue from '@assets/agents/cue.webp';
import dots from '@assets/agents/dots.webp';

// The deck's slides, in order. The nav reads these to show where you are.
export const slides = [
  { id: 'top', label: 'Cover' },
  { id: 'octopus', label: 'Why an octopus' },
  { id: 'problem', label: 'The problem' },
  { id: 'meet', label: 'Meet Octo' },
  { id: 'jobs', label: 'What he does' },
  { id: 'film', label: 'Octo at work' },
  { id: 'face', label: 'Why a face' },
  { id: 'race', label: 'The race' },
  { id: 'apart', label: 'Where ACKO wins' },
  { id: 'next', label: 'Where this goes' },
  { id: 'talk', label: 'Say hey' },
] as const;

/* 02 · Why an octopus: [number, fact, more, why it fits Octo] */
export const octopusFacts: [string, string, string, string][] = [
  ['8', 'Eight arms', 'It can hold, open and move several things at the same time.',
    'A household has many yearly tasks at once: health, car and life insurance, property tax, PUCC, FASTag. Octo keeps hold of all of them.'],
  ['⅔', 'Two-thirds of its neurons are in its arms', 'Each arm can act on its own while the brain looks after the whole.',
    'Octo advises, acts, advocates and remembers in parallel, and still sees your household as one picture.'],
  ['3', 'Three hearts', 'Two pump blood through the gills and one around the body.',
    'Built around a family, not one person: everyone’s policies, dates and money in one place.'],
  ['<1s', 'Changes colour in under a second', 'Special skin cells change its colour and texture to suit where it is.',
    'One Octo, many hats. It dresses for the job, from health claims to roadside help.'],
  ['Jars', 'Opens screw-top jars', 'Octopuses solve puzzles and remember what worked.',
    'Octo works through claims, renewals and paperwork, and remembers how it went last year.'],
  ['2,000', 'About 2,000 suckers', 'A giant Pacific octopus’s suckers can taste what they touch.',
    'Octo reads the fine print of every policy you add, so you don’t have to.'],
];
export const octopusNote = 'Octopus facts from public natural history sources. Numbers vary by species.';

/* 03 · The problem, told one line at a time. Words in [brackets] are set in the serif. */
export const problemBeats = [
  'Your [policies,] [vehicle details,] [renewals] and [bills] are scattered across different places.',
  'Often in language that’s [hard to understand.]',
  'And when you need help, there’s [no one you know] who can step in.',
];
export const yearly = ['Health insurance', 'Car insurance', 'Life insurance', 'Property tax', 'PUCC', 'FASTag', 'Health checkup', 'Rent agreement'];
export const yearlyStat = ['₹50,000 to ₹60,000', 'a year for a typical household, across 8 to 9 once-a-year tasks. Up to ₹1 lakh for some.'];
export const pains: [string, string][] = [
  ['They miss a renewal', 'Each task comes once a year, so the date slips by.'],
  ['They pay more than they need to', 'No one compares or adjusts the cover before it renews.'],
  ['They find out they’re underinsured', 'Usually right when they need the policy most.'],
];
export const gap = {
  title: 'Digital customers have no agent.',
  body: 'A human insurance agent used to know the family, advise them, do the paperwork and chase the insurer. Online, there’s no one to do that.',
};

/* 04 · Octo takes over and introduces himself */
export const selfIntro: { clip: ClipName; line: string; sub?: string }[] = [
  { clip: 'talk', line: 'Hi. I’m Octo.', sub: 'Mind if I take it from here?' },
  { clip: 'idea', line: 'I’m your personal assistant, inside the ACKO app.' },
  { clip: 'policy', line: 'I know your household, keep track of what’s due, and handle each yearly task on time.' },
  { clip: 'hug', line: 'I’m an AI, and I’ll always tell you so. Nothing happens without your OK.' },
];

/* 05 · The four jobs */
export const jobs: { clip: ClipName; n: string; name: string; title: string; body: string; points: string[] }[] = [
  {
    clip: 'policy', n: '01', name: 'Advise', title: 'Knows what you hold, and what you’re missing.',
    body: 'Reviews the policies your household holds, finds gaps, and says what to continue or change.',
    points: ['Upload policies, bills and documents', 'Bring a policy from another insurer to check', 'Compare options before you renew', 'Make sense of old LIC policies'],
  },
  {
    clip: 'mechanic', n: '02', name: 'Act', title: 'Cover that fits your budget.',
    body: 'Tell Octo what you want to spend. He picks the add-ons and IDV that fit, and buys or renews only with your approval.',
    points: ['Packages picked for your city and family', 'Add-ons chosen to fit a budget', 'Buys and renews on time', 'Only with your approval'],
  },
  {
    clip: 'claims', n: '03', name: 'Advocate', title: 'On your side when something goes wrong.',
    body: 'Trouble with a claim? Octo gives practical advice, drafts the email, shares the right contact and follows up.',
    points: ['Practical advice, in plain words', 'Drafts the email to the insurer', 'Shares the contact who can help', 'Follows up until it’s sorted'],
  },
  {
    clip: 'peek', n: '04', name: 'Remember', title: 'Keeps track, so you don’t.',
    body: 'Policies, documents and due dates for the whole household, in one place.',
    points: ['Car insurance renews in 12 days', 'PUCC expires next month', 'Property tax due by 31 March', 'Family health cover renewed in October'],
  },
];

/* 07 · Why a company needs a face */
export const faceReasons: [string, string][] = [
  ['People remember a character.', 'A feature list is forgotten by the next screen. A face, a name and a voice stay with you.'],
  ['A face shows its work.', 'One look tells you whether Octo is listening, thinking, working or needs you. No status text to read.'],
  ['One face for every product.', 'Health, car, life, claims, roadside help. Octo changes the costume, not the relationship.'],
  ['Warmth when it matters.', 'Claims and renewals happen on bad days. A friendly face makes hard moments feel less cold.'],
];
export const states: [ClipName, string][] = [
  ['music', 'Idle'], ['talk', 'Listening'], ['idea', 'Thinking'], ['policy', 'Working'], ['peek', 'Needs you'], ['celebrate', 'Done'],
];

/* 08 · The race: four launches in eight weeks, then ACKO in one */
export const launches = [
  { date: '11 Aug', name: 'Grok Bot', maker: 'xAI', img: grok, pos: '50% 40%', face: false,
    what: 'Bots you message like colleagues, sharing a cloud computer.', access: 'Desktop, mobile, Slack, Teams', price: 'From $30 a month' },
  { date: '8 Sep', name: 'Muse', maker: 'Meta', img: muse, pos: '50% 32%', face: true,
    what: 'A personal agent on its own secure virtual machine, with a fuzzy character as its face.', access: 'US only', price: 'Free tier, limit not published' },
  { date: '28 Sep', name: 'Cue', maker: 'Manus', img: cue, pos: '50% 50%', face: false,
    what: 'Each agent gets its own email, phone number and wallet.', access: 'Invite code, early access', price: 'Free during early access' },
  { date: '29 Sep', name: 'Dots', maker: 'OpenAI', img: dots, pos: '50% 90%', face: true,
    what: 'Always-on agents, each with its own cloud computer, shown as a cast of characters.', access: 'ChatGPT Pro, Business Premium, Enterprise', price: 'From $100 a month' },
];
export const launchNote = '2026 launch dates, prices and access from public sources, checked 4 Dec 2026. Images belong to their makers.';
export const oneWeek = [
  'A character with a name, a face and moods',
  'Costumes for health, car, claims and roadside help',
  'A voice in six languages',
  'Built around the ACKO app and Indian households',
];

/* 09 · Where ACKO stands apart: [topic, other agents, Octo] */
export const compare: [string, string, string][] = [
  ['Focus', 'General tasks for anyone', 'Your household’s insurance and yearly bills'],
  ['Control', 'Controls sit deep in settings', 'Buys and renews only with your approval'],
  ['Memory', 'Memory you can’t open', 'Policies, documents and due dates in one place'],
  ['Interface', 'A chat box, or a character with no job', 'A character that shows its work'],
  ['Access', 'US only, invite codes, or $30 to $100 a month', 'Inside the ACKO app, for Indian households'],
  ['Language', 'English first', 'Indian English, Hindi, Malayalam, Tamil, Kannada, Hinglish'],
];
export const compareNote = 'Other agents: Grok Bot (xAI), Muse (Meta), Cue (Manus) and Dots (OpenAI), based on public information.';

/* 10 · Where this goes: ACKO’s three goals */
export const stages: [string, string, string][] = [
  ['Protection', 'Today', 'Family health, car and personal insurance: buying, renewing and advising.'],
  ['Preservation', 'Next', 'Bills, property tax and other once-a-year items, so all 8 to 9 are handled on time.'],
  ['Prosperity', 'Later', 'Making the household’s yearly ₹50,000 to ₹1 lakh go further. Then investments.'],
];
export const stagesNote = 'Insurance first. Octo is not an open aggregator and doesn’t send you to other insurers.';
