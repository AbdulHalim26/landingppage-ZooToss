// Efek suara landing — sintesis Web Audio yang sama dengan game (prototype-merge/src/audio.js: playPop, playThrow).
// Tanpa file audio. Preferensi suara disimpan di localStorage; default nyala. Suara baru keluar setelah gestur
// pengguna (klik), sesuai aturan autoplay browser.
const KEY = "zootoss-landing-sound";
const EVENT = "zt-sound-change";

let ctx: AudioContext | null = null;

export function soundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

export function setSoundEnabled(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? "on" : "off");
  } catch {
    /* abaikan (mode privat) */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: on }));
}

export function onSoundChange(fn: (on: boolean) => void) {
  const h = (e: Event) => fn((e as CustomEvent<boolean>).detail);
  window.addEventListener(EVENT, h);
  return () => window.removeEventListener(EVENT, h);
}

function audio(): AudioContext | null {
  if (!soundEnabled()) return null;
  if (!ctx) {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    ctx = new Ctx();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(type: OscillatorType, from: number, to: number, dur: number, vol: number) {
  const a = audio();
  if (!a) return;
  const osc = a.createOscillator();
  const gain = a.createGain();
  const now = a.currentTime;
  osc.type = type;
  osc.frequency.setValueAtTime(from, now);
  osc.frequency.exponentialRampToValueAtTime(to, now + dur);
  gain.gain.setValueAtTime(vol, now);
  gain.gain.exponentialRampToValueAtTime(0.01, now + dur);
  osc.connect(gain);
  gain.connect(a.destination);
  osc.start(now);
  osc.stop(now + dur);
}

/** "pop" tombol (game: playPop) */
export const playPop = () => tone("sine", 320, 750, 0.08, 0.2);

/** lemparan makanan (game: playThrow, skor acak kecil supaya nadanya bervariasi) */
export const playThrow = () => {
  const base = 200 + Math.floor(Math.random() * 4) * 30;
  tone("triangle", base, base * 2.5, 0.22, 0.25);
};

/** deret nada (dipakai playCatch / playCoins / playLevelUp di game) */
function notes(type: OscillatorType, freqs: number[], step: number, dur: number, vol: number) {
  const a = audio();
  if (!a) return;
  const now = a.currentTime;
  freqs.forEach((f, i) => {
    const osc = a.createOscillator();
    const gain = a.createGain();
    const start = now + i * step;
    osc.type = type;
    osc.frequency.setValueAtTime(f, start);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.01, start + dur);
    osc.connect(gain);
    gain.connect(a.destination);
    osc.start(start);
    osc.stop(start + dur);
  });
}

/** hewan ditangkap (game: playCatch; rarity tinggi dapat 2 nada tambahan) */
export const playCatch = (high = false) =>
  notes("sine", high ? [440, 554, 659, 880, 1108, 1318] : [440, 554, 659, 880], 0.08, 0.2, 0.2);

/** koin (game: playCoins) — dipakai saat hewan memakan makanan */
export const playCoins = () => notes("sine", [987.77, 1318.51], 0.07, 0.15, 0.18);

/** naik level (game: playLevelUp) — dipakai confetti tombol Play Now */
export const playLevelUp = () => notes("triangle", [392, 523.25, 659.25, 783.99, 1046.5], 0.06, 0.2, 0.22);
