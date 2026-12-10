"use client";

import { useEffect } from "react";
import { playPop, playThrow } from "@/lib/sfx";

// Lapisan interaksi landing (tanpa markup sendiri):
// - reveal saat scroll: elemen [data-reveal] diberi .is-in ketika masuk layar (animasinya di CSS)
// - parallax: [data-parallax] digeser pelan sesuai posisinya terhadap tengah layar (--py, kekuatan = --depth)
// - klik di area kosong = lempar makanan voxel dari game (memantul lalu hilang) + suara lempar;
//   saat mendarat dikirim event "zt-food-land" (dipakai barisan hewan big footer untuk makan)
// - suara "pop" di tombol / tab / link
// Semua gerak dimatikan kalau pengguna memilih prefers-reduced-motion.
const FOODS = ["carrot", "apple", "meat", "burger", "sushi", "candy-cane", "star-cake", "golden-carrot", "magma-roll", "frost-crystal"];
const MAX_TOSS = 10;

export default function MotionLayer() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: (() => void)[] = [];

    // ---------------------------------------------------------------- reveal
    if (!reduce) {
      root.classList.add("motion");
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // ---------------------------------------------------------------- parallax
    if (!reduce) {
      const items = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      let raf = 0;
      const update = () => {
        raf = 0;
        const mid = window.innerHeight / 2;
        for (const el of items) {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > window.innerHeight + 200) continue;
          const depth = parseFloat(getComputedStyle(el).getPropertyValue("--depth")) || 0;
          el.style.setProperty("--py", `${((r.top + r.height / 2 - mid) * -depth).toFixed(1)}px`);
        }
      };
      const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(raf);
      });
    }

    // ---------------------------------------------------------------- klik: pop / lempar makanan
    const layer = document.createElement("div");
    layer.className = "toss-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.append(layer);
    cleanups.push(() => layer.remove());

    let active = 0;
    const toss = (x: number, y: number) => {
      if (active >= MAX_TOSS) return;
      active++;
      const img = document.createElement("img");
      img.src = `/images/props/${FOODS[Math.floor(Math.random() * FOODS.length)]}.webp`;
      img.alt = "";
      img.className = "toss-food";
      layer.append(img);
      const size = 56;
      let px = x, py = y;
      let vx = (Math.random() < 0.5 ? -1 : 1) * (90 + Math.random() * 200);
      let vy = -(560 + Math.random() * 220);
      let rot = 0;
      const spin = (Math.random() - 0.5) * 900;
      const ground = Math.min(window.innerHeight - size / 2, y + 90 + Math.random() * 60);
      let bounces = 0, rest = 0, last = performance.now();
      const step = (now: number) => {
        const dt = Math.min(0.033, (now - last) / 1000);
        last = now;
        vy += 1700 * dt;
        px += vx * dt; py += vy * dt; rot += spin * dt * (bounces ? 0.4 : 1);
        if (py > ground && vy > 0) {
          py = ground;
          bounces++;
          // pendaratan pertama: kabari yang berminat (hewan di big footer bisa "memakannya")
          if (bounces === 1) {
            window.dispatchEvent(new CustomEvent("zt-food-land", {
              detail: { x: px, y: py, eat: () => { rest = Math.max(rest, 0.8); vx = 0; } },
            }));
          }
          vy = bounces < 3 ? -vy * 0.42 : 0;
          vx *= 0.6;
        }
        if (bounces >= 3 || (bounces && Math.abs(vy) < 40)) rest += dt;
        const fade = rest > 0.5 ? Math.max(0, 1 - (rest - 0.5) / 0.4) : 1;
        img.style.transform = `translate(${px - size / 2}px, ${py - size / 2}px) rotate(${rot}deg)`;
        img.style.opacity = String(fade);
        if (fade <= 0) { img.remove(); active--; return; }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const INTERACTIVE = "a, button, [role='tab'], input, select, textarea, label, video, .animal-track";
    const onClick = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const hit = t?.closest(INTERACTIVE);
      if (hit) {
        if (hit.matches("a, button, [role='tab']")) playPop();
        return;
      }
      if (reduce || e.button !== 0) return;
      playThrow();
      toss(e.clientX, e.clientY);
    };
    document.addEventListener("click", onClick);
    cleanups.push(() => document.removeEventListener("click", onClick));

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
