"use client";

import { useRef } from "react";

// Kartu NFT Champion besar di samping langkah Mint: gambar kartu asli dari game (animalCard.js, 750×1050, ditangkap
// dari build a724ed6), miring, dengan kilau hologram. Kursor menggerakkan kemiringan & arah kilau (seperti modal
// kartu di game). Dimatikan untuk prefers-reduced-motion (lewat CSS).
export default function NftShowcase() {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 14).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${(x * 18).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${((x + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${((y + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    ["--rx", "--ry", "--gx", "--gy"].forEach((p) => el.style.removeProperty(p));
  };

  return (
    <figure className="nft-showcase" data-reveal="pop">
      <div ref={ref} className="nft-card" onPointerMove={onMove} onPointerLeave={onLeave}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/guide/nft-card.webp"
          alt="Champion NFT card: Cosmic Dragon, Mythic, with HP, ATK, SPD and moves"
          width={750}
          height={1050}
          loading="lazy"
          decoding="async"
        />
        <i className="nft-holo" aria-hidden="true" />
      </div>
      <figcaption>Your Champion card, minted on-chain</figcaption>
    </figure>
  );
}
