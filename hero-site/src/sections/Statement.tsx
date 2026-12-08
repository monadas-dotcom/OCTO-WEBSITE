import { ScrollText } from '../components/ScrollText';

// Words prefixed with _ are set in the italic serif.
export function Statement() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-[18vh] md:px-8">
      <p className="mb-8 text-xs font-medium uppercase tracking-[0.2em] text-muted">Why Octo</p>
      <ScrollText
        className="text-[clamp(1.8rem,4.4vw,3.6rem)] font-semibold leading-[1.12] tracking-[-0.03em]"
        text="Insurance is forty pages of fine print and a phone tree. Octo is the _opposite. He reads the small stuff, explains it like a _friend would, and stays with you from the first question to the _last claim."
      />
    </section>
  );
}
