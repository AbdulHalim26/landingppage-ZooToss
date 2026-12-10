"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { playCatch, playCoins } from "@/lib/sfx";

// Barisan hewan di big footer (potret render dari game). Interaksi:
// - klik hewan → melompat + suara tangkap (game: playCatch) + gelembung nama & rarity
// - makanan yang dilempar (klik area kosong, MotionLayer) dan mendarat dekat hewan → hewan memakannya
//   (makanan hilang, hewan mengunyah, suara koin + gelembung "Yum!")
type Rarity = "Common" | "Rare" | "Epic" | "Legendary" | "Mythic";
const PARADE: { id: string; name: string; rarity: Rarity }[] = [
  { id: "puppy", name: "Puppy", rarity: "Common" },
  { id: "pastel-chick", name: "Pastel Chick", rarity: "Common" },
  { id: "volcano-brachio", name: "Volcano Brachio", rarity: "Epic" },
  { id: "cosmic-dragon", name: "Cosmic Dragon", rarity: "Mythic" },
  { id: "frost-wolf", name: "Frost Wolf", rarity: "Rare" },
  { id: "slime-frog", name: "Slime Frog", rarity: "Common" },
  { id: "golden-retriever", name: "Golden Retriever", rarity: "Epic" },
];

type Bubble = { i: number; text: string; rarity?: Rarity; key: number };

export default function FooterParade() {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const timer = useRef<number>(0);

  const act = (i: number, kind: "hop" | "munch", text: string, rarity?: Rarity) => {
    const el = refs.current[i];
    if (el) {
      el.classList.remove("is-hop", "is-munch");
      void el.offsetWidth; // ulang animasi
      el.classList.add(kind === "hop" ? "is-hop" : "is-munch");
    }
    window.clearTimeout(timer.current);
    setBubble({ i, text, rarity, key: Date.now() });
    timer.current = window.setTimeout(() => setBubble(null), 1800);
  };

  useEffect(() => {
    const onLand = (e: Event) => {
      const { x, y, eat } = (e as CustomEvent<{ x: number; y: number; eat: () => void }>).detail;
      let best = -1, dist = Infinity;
      refs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0;
        const dy = y < r.top - 60 ? r.top - 60 - y : y > r.bottom + 40 ? y - r.bottom - 40 : 0;
        const d = Math.hypot(dx, dy);
        if (d < 70 && d < dist) { dist = d; best = i; }
      });
      if (best < 0) return;
      eat();
      playCoins();
      act(best, "munch", "Yum!");
    };
    window.addEventListener("zt-food-land", onLand);
    return () => {
      window.removeEventListener("zt-food-land", onLand);
      window.clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className="footer-parade">
      {PARADE.map((a, i) => (
        <button
          key={a.id}
          ref={(el) => { refs.current[i] = el; }}
          type="button"
          className="parade-animal"
          style={{ "--i": i } as CSSProperties}
          aria-label={`${a.name}, ${a.rarity}`}
          onClick={() => {
            playCatch(a.rarity === "Legendary" || a.rarity === "Mythic");
            act(i, "hop", a.name, a.rarity);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/animals/${a.id}.webp`} alt="" width={320} height={320} loading="lazy" decoding="async" />
          {bubble?.i === i && (
            <span key={bubble.key} className="parade-bubble" data-rarity={bubble.rarity}>
              {bubble.text}
              {bubble.rarity && <small>{bubble.rarity}</small>}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
