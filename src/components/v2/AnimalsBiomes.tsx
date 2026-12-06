"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { BIOMES } from "@/data/biomes-v3";

// Section 3 — Animals & Biome (v3). 1 layar = 1 section: judul + tab biome (pill ikon + nama) di area bersih;
// di bawahnya panel ber-frame dengan latar lingkungan biome (render tanpa hewan, diredupkan) dan kartu index
// hewan dalam 1 baris yang bisa digeser (tombol panah). Potret hewan = cara render Index di game
// (animalThumbs.js), resolusi lebih besar. Data dari gameData.js.
const RARITY_COLOR = {
  Common: "#b8c2cc",
  Rare: "#2f8cff",
  Epic: "#a24bff",
  Legendary: "#ffc21a",
  Mythic: "#19e6c1",
} as const;

export default function AnimalsBiomes() {
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = useRef<HTMLUListElement>(null);

  // tablist: panah kiri/kanan, Home/End (pola WAI-ARIA tabs, aktivasi otomatis)
  const onKey = (e: KeyboardEvent) => {
    const last = BIOMES.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  // status ujung carousel → tombol panah nonaktif di ujung
  const updateEdge = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);

  // ganti biome → carousel kembali ke awal
  useEffect(() => {
    if (track.current) track.current.scrollLeft = 0;
    updateEdge();
  }, [active, updateEdge]);

  useEffect(() => {
    window.addEventListener("resize", updateEdge);
    return () => window.removeEventListener("resize", updateEdge);
  }, [updateEdge]);

  const slide = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0") : el.clientWidth;
    el.scrollBy({ left: dir * step * Math.max(1, Math.floor(el.clientWidth / step)), behavior: "smooth" });
  };

  const biome = BIOMES[active];

  return (
    <section id="animals" className="animals" aria-labelledby="animals-title">
      <div className="animals-head">
        <h2 id="animals-title" className="zt-section-title" data-reveal="pop">Catch them all across 9 biomes</h2>
        <div className="biomes-tabs" data-reveal="rise" role="tablist" aria-label="Biomes" onKeyDown={onKey}>
          {BIOMES.map((b, i) => (
            <button
              key={b.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`biome-tab-${b.id}`}
              aria-selected={i === active}
              aria-controls="biome-panel"
              tabIndex={i === active ? 0 : -1}
              className="biome-tab"
              onClick={() => setActive(i)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/images/biomes/${b.id}-thumb.webp`} alt="" width={240} height={150} loading="lazy" decoding="async" />
              <span>{b.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div
        id="biome-panel"
        role="tabpanel"
        aria-labelledby={`biome-tab-${biome.id}`}
        className="animals-stage"
        data-reveal="rise"
        style={{ "--biome-accent": biome.accent } as CSSProperties}
      >
        {BIOMES.map((b, i) => (
          <picture key={b.id} className="animals-stage-bg" data-active={i === active}>
            <source media="(orientation: portrait)" srcSet={`/images/biome-env/${b.id}-mobile.webp`} />
            <img src={`/images/biome-env/${b.id}-desktop.webp`} alt="" loading="lazy" decoding="async" />
          </picture>
        ))}

        <button type="button" className="animals-arrow is-prev" aria-label="Previous animals" disabled={edge.start} onClick={() => slide(-1)}>
          <span aria-hidden="true">‹</span>
        </button>

        <ul
          ref={track}
          className="animal-track"
          aria-label={`${biome.name} animals`}
          onScroll={updateEdge}
        >
          {biome.animals.map((a, i) => (
            <li
              key={`${biome.id}-${a.id}`} // kunci per biome → kartu dipasang ulang, animasi masuk diputar lagi
              className="animal-card"
              data-rarity={a.rarity}
              style={{ "--rarity": RARITY_COLOR[a.rarity], "--i": i } as CSSProperties}
            >
              <div className="animal-portrait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/animals/${a.id}.webp`} alt="" width={320} height={320} loading="lazy" decoding="async" />
              </div>
              <div className="animal-info">
                <h3>{a.name}</h3>
                <span className="rarity-badge">{a.rarity}</span>
              </div>
            </li>
          ))}
        </ul>

        <button type="button" className="animals-arrow is-next" aria-label="Next animals" disabled={edge.end} onClick={() => slide(1)}>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  );
}
