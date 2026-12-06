import type { CSSProperties } from "react";

// Dekor "langit" di belakang section Gameplay + Animals: awan voxel melayang pelan dan makanan voxel dari game
// (render foods.json) mengambang di pinggir. Posisi dalam % tinggi zona langit. --depth = kekuatan parallax
// (diatur MotionLayer saat scroll); --dur/--delay = ritme ayunan. Semua dekoratif (aria-hidden).
type Item = { src: string; top: number; side: "left" | "right"; inset: number; size: number; rot?: number; depth: number; dur: number; delay: number; narrow?: boolean };

const CLOUDS: Item[] = [
  { src: "cloud-1", top: 3, side: "left", inset: -4, size: 300, depth: 0.05, dur: 70, delay: -10 },
  { src: "cloud-2", top: 14, side: "right", inset: -6, size: 260, depth: 0.08, dur: 85, delay: -40 },
  { src: "cloud-3", top: 36, side: "left", inset: 2, size: 220, depth: 0.06, dur: 90, delay: -25 },
  { src: "cloud-1", top: 54, side: "right", inset: 0, size: 280, depth: 0.05, dur: 75, delay: -55 },
  { src: "cloud-2", top: 74, side: "left", inset: -5, size: 240, depth: 0.07, dur: 95, delay: -5 },
  { src: "cloud-3", top: 90, side: "right", inset: 4, size: 230, depth: 0.06, dur: 80, delay: -30 },
];

const PROPS: Item[] = [
  { src: "carrot", top: 9, side: "left", inset: 4, size: 96, rot: -18, depth: 0.18, dur: 4.2, delay: 0, narrow: true },
  { src: "burger", top: 20, side: "right", inset: 5, size: 104, rot: 12, depth: 0.12, dur: 5, delay: -1.2 },
  { src: "sushi", top: 31, side: "left", inset: 3, size: 88, rot: 10, depth: 0.22, dur: 4.6, delay: -2.1 },
  { src: "star-cake", top: 43, side: "right", inset: 3, size: 96, rot: -10, depth: 0.16, dur: 5.4, delay: -0.6, narrow: true },
  { src: "apple", top: 55, side: "left", inset: 5, size: 84, rot: 14, depth: 0.14, dur: 4.4, delay: -3 },
  { src: "candy-cane", top: 66, side: "right", inset: 5, size: 90, rot: 20, depth: 0.2, dur: 4.8, delay: -1.8 },
  { src: "golden-carrot", top: 79, side: "left", inset: 3, size: 92, rot: 16, depth: 0.17, dur: 5.2, delay: -2.6, narrow: true },
  { src: "magma-roll", top: 90, side: "right", inset: 4, size: 88, rot: -14, depth: 0.13, dur: 4.5, delay: -0.3 },
];

function place(it: Item): CSSProperties {
  return {
    top: `${it.top}%`,
    [it.side]: `${it.inset}%`,
    "--size": `${it.size}px`,
    "--rot": `${it.rot ?? 0}deg`,
    "--depth": it.depth,
    "--dur": `${it.dur}s`,
    "--delay": `${it.delay}s`,
  } as CSSProperties;
}

export default function SkyDecor() {
  return (
    <div className="sky-decor" aria-hidden="true">
      {CLOUDS.map((c, i) => (
        <div key={`c${i}`} className="sky-item is-cloud" data-parallax style={place(c)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/props/${c.src}.webp`} alt="" loading="lazy" decoding="async" />
        </div>
      ))}
      {PROPS.map((p) => (
        <div key={p.src} className={`sky-item is-prop${p.narrow ? " keep-narrow" : ""}`} data-parallax style={place(p)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/props/${p.src}.webp`} alt="" loading="lazy" decoding="async" />
        </div>
      ))}
    </div>
  );
}
