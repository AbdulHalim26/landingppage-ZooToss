"use client";

import { useRef } from "react";
import { playLevelUp } from "@/lib/sfx";

// Tombol Play Now besar di big footer: confetti voxel (kotak warna palet game) meletup saat kursor masuk
// (paling sering tiap 1,5 detik) dan saat diklik, plus suara naik level (game: playLevelUp) saat diklik.
const COLORS = ["#ff7a1a", "#3ccb5a", "#ff3d7f", "#7ccbff", "#ffc21a", "#19e6c1", "#ffffff"];

export default function ConfettiPlay({ href, children }: { href: string; children: React.ReactNode }) {
  const last = useRef(0);

  const burst = (el: HTMLElement, n: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const layer = document.createElement("div");
    layer.className = "confetti-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);
    const bits = Array.from({ length: n }, () => {
      const b = document.createElement("i");
      b.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
      const s = 8 + Math.random() * 8;
      b.style.width = b.style.height = `${s}px`;
      layer.append(b);
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const sp = 380 + Math.random() * 420;
      return {
        b, x: r.left + r.width / 2 + (Math.random() - 0.5) * r.width * 0.8, y: r.top + r.height * 0.3,
        vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, rot: Math.random() * 360, vr: (Math.random() - 0.5) * 720,
      };
    });
    let t0 = performance.now(), age = 0;
    const step = (now: number) => {
      const dt = Math.min(0.033, (now - t0) / 1000);
      t0 = now; age += dt;
      for (const p of bits) {
        p.vy += 1300 * dt; p.vx *= 0.99;
        p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
        p.b.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${p.rot}deg)`;
        p.b.style.opacity = String(Math.max(0, 1 - Math.max(0, age - 0.9) / 0.5));
      }
      if (age < 1.4) requestAnimationFrame(step);
      else layer.remove();
    };
    requestAnimationFrame(step);
  };

  return (
    <a
      className="zt-play footer-play"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal="pop"
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        const now = performance.now();
        if (now - last.current < 1500) return;
        last.current = now;
        burst(e.currentTarget, 22);
      }}
      onClick={(e) => {
        playLevelUp();
        burst(e.currentTarget, 40);
      }}
    >
      {children}
    </a>
  );
}
