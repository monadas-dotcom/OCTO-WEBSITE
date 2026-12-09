// Sound for the deck: soft tones made in the browser, and Octo's hello in
// his intro (ElevenLabs, Priya: a warm Indian-English female voice). On by default, with no
// click needed; the switch in the corner turns it off. Everything tries to
// play with sound straight away. Some browsers refuse sound until the visitor
// clicks, taps or presses a key (scrolling doesn't count); there the tones and
// voice wait for that, and the film plays muted until then (see Film.tsx).
import { useEffect, useState } from 'react';

let on = true;
let ctx: AudioContext | null = null;
let unlocked = false; // has the page had a click, tap or key press yet?

// Try to start the tone engine straight away. If the browser allows sound
// without a gesture it runs now; if not it stays suspended until unlock().
try {
  ctx = new AudioContext();
  void ctx.resume().then(() => { if (ctx?.state === 'running') unlocked = true; });
} catch { /* no Web Audio: tones stay silent */ }

// A click, tap or key press always lets the page make sound: start the tone
// engine if it isn't running, and tell the film it may unmute.
function unlock() {
  if (unlocked) return;
  unlocked = true;
  if (on) {
    ctx ??= new AudioContext();
    void ctx.resume();
  }
  window.dispatchEvent(new Event('octo-unlock'));
  for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) removeEventListener(ev, unlock, true);
}
for (const ev of ['pointerdown', 'keydown', 'touchend'] as const) addEventListener(ev, unlock, true);
let speaking: HTMLAudioElement | null = null;

export const soundOn = () => on;

export function setSound(next: boolean) {
  on = next;
  if (on && unlocked) {
    ctx ??= new AudioContext();
    void ctx.resume();
    tone('on'); // a small confirmation that sound works
  } else {
    tone('off');
    speaking?.pause();
    speaking = null;
  }
  window.dispatchEvent(new CustomEvent('octo-sound', { detail: on }));
}

export function useSound() {
  const [s, setS] = useState(on);
  useEffect(() => {
    const f = (e: Event) => setS((e as CustomEvent<boolean>).detail);
    addEventListener('octo-sound', f);
    return () => removeEventListener('octo-sound', f);
  }, []);
  return s;
}

// Every tone is a soft sine through a gentle low-pass, with a slow fade in
// and a long fade out, kept quiet so it sits under the page.
// tick: a faint note as a line appears. whoosh: a soft breath into the
// tunnel. chime: a warm two-note bell as Octo lands. on / off: a rising or
// falling pair of notes for the sound switch.
type Kind = 'tick' | 'whoosh' | 'chime' | 'on' | 'off';

function note(c: AudioContext, out: AudioNode, freq: number, at: number, peak: number, attack: number, decay: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(peak, at + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, at + attack + decay);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + attack + decay + 0.05);
}

export function tone(kind: Kind) {
  // Only on a running engine: notes queued on a suspended one would all play
  // at once when it starts.
  if (!ctx || ctx.state !== 'running' || (!on && kind !== 'off')) return;
  const c = ctx;
  const t = c.currentTime;
  const soft = c.createBiquadFilter();
  soft.type = 'lowpass';
  soft.frequency.value = 2200;
  soft.connect(c.destination);

  if (kind === 'tick') note(c, soft, 587.33, t, 0.018, 0.015, 0.35); // D5, barely there

  if (kind === 'on') {
    note(c, soft, 523.25, t, 0.03, 0.06, 0.9); // C5
    note(c, soft, 783.99, t + 0.14, 0.025, 0.06, 1.1); // G5
  }
  if (kind === 'off') {
    note(c, soft, 783.99, t, 0.025, 0.05, 0.6);
    note(c, soft, 523.25, t + 0.12, 0.02, 0.05, 0.8);
  }

  if (kind === 'chime') {
    note(c, soft, 659.25, t, 0.03, 0.04, 1.6); // E5
    note(c, soft, 987.77, t + 0.18, 0.02, 0.04, 1.8); // B5
    note(c, soft, 329.63, t, 0.015, 0.2, 1.8); // a low E under it, for warmth
  }

  if (kind === 'whoosh') {
    const len = 2.2;
    const buf = c.createBuffer(1, c.sampleRate * len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = c.createBufferSource();
    src.buffer = buf;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(250, t);
    lp.frequency.exponentialRampToValueAtTime(1100, t + len * 0.6);
    lp.frequency.exponentialRampToValueAtTime(300, t + len);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + len * 0.5);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    src.connect(lp).connect(g).connect(c.destination);
    src.start(t);
    src.stop(t + len);
    soft.disconnect();
  }
}

// Octo's hello, from public/voice/. Plays each time his screen comes in. If
// the browser refuses sound before a click, it plays at the first click or key
// press instead, unless hush() was called (he's left the screen) by then.
let waiting: string | null = null;
export function say(line: 'hi') {
  if (!on) return;
  speaking?.pause();
  speaking = new Audio(`${import.meta.env.BASE_URL}voice/${line}.mp3`);
  waiting = null;
  void speaking.play().catch(() => {
    waiting = line;
    addEventListener('octo-unlock', () => { if (waiting === line) say(line as 'hi'); }, { once: true });
  });
}
export function hush() {
  waiting = null;
  speaking?.pause();
  speaking = null;
}
