import { setSound, useSound } from '../sound';

// A small glass switch in the bottom-left corner: sound is on by default, and
// this turns it off (and the film with it).
export function SoundToggle() {
  const on = useSound();
  return (
    <button
      type="button"
      onClick={() => setSound(!on)}
      aria-pressed={on}
      aria-label={on ? 'Turn site sound off' : 'Turn site sound on'}
      className="fixed bottom-5 left-5 z-50 flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-glass py-2 pl-3 pr-3.5 text-[13px] font-medium text-ink shadow-[0_10px_30px_rgb(0_0_0/0.15)] backdrop-blur-xl transition-transform hover:scale-[1.04]"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden>
        <path d="M11 5 6 9H3v6h3l5 4V5z" />
        {on ? (
          <>
            <path d="M15.5 8.5a5 5 0 0 1 0 7" />
            <path d="M18.5 5.5a9 9 0 0 1 0 13" />
          </>
        ) : (
          <path d="m16 9 5 6M21 9l-5 6" />
        )}
      </svg>
      <span>{on ? 'Sound on' : 'Sound off'}</span>
    </button>
  );
}
