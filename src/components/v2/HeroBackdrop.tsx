import type { CSSProperties } from "react";
import FadeImg from "./FadeImg";

// Hero v3: background panorama (render dunia game asli, art-direction/tools/landing-render shot hero3-*).
// Pilihan AD: desktop = "Lintasan ke semua biome", HP (portrait) = "Courtyard + lintasan".
// "Hero hidup": render dasar tanpa hewan (bayangannya tetap) + tiap hewan sebagai layer terpisah (runHeroLayers),
// ditumpuk persis di posisinya lalu bergerak pelan (lompat kecil). Kotak .hero-scene meniru object-fit: cover
// dengan tambatan bawah-tengah supaya layer tetap menempel di gambar pada rasio layar apa pun.
type Actor = { id: string; x: number; y: number; w: number; dur?: number; delay?: number; still?: boolean };
type Scene = { key: string; base: string; w: number; h: number; actors: Actor[]; hideOn: string };

// urutan = jauh → dekat (yang dekat digambar paling atas). x/y/w dalam piksel render.
const SCENES: Scene[] = [
  {
    key: "desktop",
    base: "/images/hero3/track-desktop-base.webp",
    w: 2560,
    h: 1440,
    hideOn: "portrait",
    actors: [
      { id: "track-a5", x: 1209, y: 868, w: 112, dur: 2.6, delay: 0.3 }, // volcano brachio
      { id: "track-a4", x: 1200, y: 872, w: 174, dur: 2.2, delay: 1.1 }, // giant bat bear
      { id: "track-a2", x: 1075, y: 909, w: 263, dur: 2.8, delay: 0.6 }, // giant sunset elephant
      { id: "track-a1", x: 1226, y: 1000, w: 303, dur: 2.4, delay: 1.5 }, // giant pastel pig
      { id: "track-a3", x: 1272, y: 1171, w: 84, dur: 1.4, delay: 0.2 }, // sunset parrot
      { id: "track-a0", x: 1073, y: 1137, w: 211, dur: 1.9, delay: 0.9 }, // golden retriever
    ],
  },
  {
    key: "mobile",
    base: "/images/hero3/courtyard-mobile-base.webp",
    w: 1080,
    h: 2340,
    hideOn: "landscape",
    actors: [
      { id: "courtyard-a6", x: 296, y: 1439, w: 321, dur: 2.8, delay: 0.4 }, // giant sunset elephant
      { id: "courtyard-a5", x: 464, y: 1456, w: 398, dur: 2.4, delay: 1.2 }, // giant pastel pig
      { id: "courtyard-a0", x: 835, y: 2035, w: 227, dur: 1.7, delay: 0.1 }, // rabbit
      { id: "courtyard-a1", x: 57, y: 2098, w: 341, dur: 2.0, delay: 0.8 }, // puppy
      { id: "courtyard-a2", x: 633, y: 2073, w: 295, dur: 1.9, delay: 1.4 }, // cat
      { id: "courtyard-a3", x: 117, y: 2333, w: 74, still: true }, // golden retriever (terpotong tepi bawah)
    ],
  },
];

// GIF 1×1 transparan: sumber untuk orientasi yang tidak dipakai, supaya gambar dasar scene lain tidak diunduh
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export default function HeroBackdrop() {
  return (
    <div className="hero-bg" aria-hidden="true">
      {SCENES.map((s) => (
        <div
          key={s.key}
          className={`hero-scene is-${s.key}`}
          style={{ "--ar": `${s.w} / ${s.h}`, "--arn": s.w / s.h } as CSSProperties}
        >
          <picture>
            <source media={`(orientation: ${s.hideOn})`} srcSet={BLANK} />
            <img className="hero-scene-base" src={s.base} alt="" decoding="async" fetchPriority={s.key === "desktop" ? "high" : "auto"} />
          </picture>
          {s.actors.map((a) => (
            // <picture> + GIF kosong untuk orientasi lain: layer scene yang tersembunyi tidak diunduh,
            // dan React tidak memasang preload <head> untuk gambar di dalam <picture>
            <picture key={a.id}>
              <source media={`(orientation: ${s.hideOn})`} srcSet={BLANK} />
              <FadeImg
                className={`hero-actor${a.still ? " is-still" : ""}`}
                src={`/images/hero3/actors/${a.id}.webp`}
                decoding="async"
                fetchPriority={s.key === "desktop" ? "high" : "auto"}
                style={
                  {
                    left: `${(a.x / s.w) * 100}%`,
                    top: `${(a.y / s.h) * 100}%`,
                    width: `${(a.w / s.w) * 100}%`,
                    "--dur": `${a.dur ?? 2}s`,
                    "--delay": `${a.delay ?? 0}s`,
                  } as CSSProperties
                }
              />
            </picture>
          ))}
        </div>
      ))}
      {/* awan voxel melayang di langit hero */}
      <div className="hero-clouds">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cloud c1" src="/images/props/cloud-1.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cloud c2" src="/images/props/cloud-2.webp" alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cloud c3" src="/images/props/cloud-3.webp" alt="" />
      </div>
    </div>
  );
}
