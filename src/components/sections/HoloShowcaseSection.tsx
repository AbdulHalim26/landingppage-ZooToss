"use client";

import React, { useState } from "react";
import { RotateCw, Sparkles } from "lucide-react";
import HoloCard from "@/components/reactbits/HoloCard";
import type { HoloPreset } from "@/components/reactbits/types";

const PRESET_OPTIONS: { id: HoloPreset; label: string }[] = [
  { id: "cosmos", label: "Cosmos" },
  { id: "rainbow", label: "Rainbow" },
  { id: "gold", label: "Gold Foil" },
  { id: "shards", label: "Shards" },
  { id: "bursts", label: "Bursts" },
  { id: "stars", label: "Stars" },
  { id: "swirl", label: "Swirl" },
  { id: "glitter", label: "Glitter" },
];

export default function HoloShowcaseSection() {
  const [selectedPreset, setSelectedPreset] = useState<HoloPreset>("cosmos");

  return (
    <section
      id="holo-cards"
      className="relative overflow-hidden border-b border-white/10 bg-[#0D1324] py-20"
    >
      {/* Subtle radial glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#19E6C1]/10 blur-[130px]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[#FF7A1A]/10 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#19E6C1]">
              Interactive Asset Showcase · Collectible Voxel IP
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-fredoka)] text-3xl font-bold text-[#FFF4DC] sm:text-4xl">
              Holographic Mythic &amp; Legendary Voxel Cards
            </h2>
            <p className="mt-3 text-slate-300">
              Every rare catch in Zoo Toss is built to feel like a trophy—from
              Mythic Galaxy beasts to Giant Volcanic bosses—primed for Phase 3
              collectible trading and cosmetic monetization.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 lg:self-auto">
            <RotateCw className="h-3.5 w-3.5 text-[#FF7A1A]" />
            Hover to tilt foil · Click any card to flip
          </div>
        </div>

        {/* Interactive Holo Preset Switcher */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-[#FFC21A]" />
            Foil Shader:
          </span>
          {PRESET_OPTIONS.map((opt) => {
            const active = opt.id === selectedPreset;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedPreset(opt.id)}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  active
                    ? "border-[#19E6C1]/60 bg-[#19E6C1]/15 text-[#5CF5D8]"
                    : "border-white/10 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Holo Cards Grid */}
        <div className="mt-12 grid items-center justify-items-center gap-10 md:grid-cols-2">
          {/* Card 1: Mythic Cosmic Dragon */}
          <div className="flex flex-col items-center">
            <HoloCard
              image="/images/card-cosmic-dragon.jpg"
              backImage="/images/card-back-zootoss.jpg"
              alt="Cosmic Dragon — Mythic Galaxy Biome Voxel Card"
              preset={selectedPreset}
              foilColor="#c8f7ff"
              intensity={0.88}
              edgeSparkle={0.85}
              frame={4}
              glare={0.55}
              width={310}
              radius={18}
            />
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2">
                <span className="rounded-md border border-[#19E6C1]/45 bg-[#19E6C1]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#5CF5D8]">
                  MYTHIC
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Galaxy Biome · 3,006–5,000 m
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-xl font-bold text-[#FFF4DC]">
                Cosmic Dragon
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                Top-tier endgame trophy catch unlocked with Nebula Cake bait. Up
                to 12× Rainbow mutation multiplier.
              </p>
            </div>
          </div>

          {/* Card 2: Legendary Volcano Brachio */}
          <div className="flex flex-col items-center">
            <HoloCard
              image="/images/card-lava-titan.jpg"
              backImage="/images/card-back-zootoss.jpg"
              alt="Volcano Brachio — Legendary Lava Biome Voxel Card"
              preset={selectedPreset === "cosmos" ? "gold" : selectedPreset}
              foilColor="#ffe0a3"
              intensity={0.85}
              edgeSparkle={0.85}
              frame={4}
              glare={0.55}
              width={310}
              radius={18}
            />
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2">
                <span className="rounded-md border border-[#FFC21A]/45 bg-[#FFC21A]/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[#FFD866]">
                  LEGENDARY
                </span>
                <span className="font-mono text-xs text-slate-400">
                  Lava Biome · 596–925 m
                </span>
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-xl font-bold text-[#FFF4DC]">
                Volcano Brachio
              </h3>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                High-earning mid-to-late game anchor caught via Magma Roll bait
                under Heatwave thermal lift.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
