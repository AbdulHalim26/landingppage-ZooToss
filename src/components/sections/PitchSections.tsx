"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Dumbbell,
  ExternalLink,
  Gamepad2,
  Repeat,
  Sparkles,
  Target,
} from "lucide-react";
import Magnet from "@/components/reactbits/Magnet";
import HoloCard from "@/components/reactbits/HoloCard";
import { BIOMES, MUTATIONS, ZOOTOSS_LINKS } from "@/data/zootoss";
import { renderAnimalHoloCard } from "@/lib/voxelCardRenderer";

const CORE_LOOP = [
  {
    num: "01",
    title: "Throw",
    icon: Target,
    color: "text-[#FF7A1A]",
    line: "Time the meter across a 5,000m runway shaped by wind & biome physics.",
  },
  {
    num: "02",
    title: "Catch & Mutate",
    icon: Sparkles,
    color: "text-[#19E6C1]",
    line: "Collect 68+ voxel beasts with up to 12× Rainbow income multipliers.",
  },
  {
    num: "03",
    title: "Earn & Train",
    icon: Dumbbell,
    color: "text-[#3CCB5A]",
    line: "Live 3D Pen pays passive Cash/min while AFK Pull-Ups scale Power.",
  },
  {
    num: "04",
    title: "Rebirth",
    icon: Repeat,
    color: "text-[#FF3D7F]",
    line: "Daily Quests, Bestiary (+5%), and Rebirth Prestige (+50%) loop forever.",
  },
];

const RARITY_DOT: Record<string, string> = {
  Common: "#B8C2CC",
  Rare: "#2F8CFF",
  Epic: "#A24BFF",
  Legendary: "#FFC21A",
  Mythic: "#19E6C1",
};

export default function PitchSections() {
  const [activeBiomeId, setActiveBiomeId] = useState<string>(BIOMES[8].id);
  const [selectedAnimalName, setSelectedAnimalName] = useState<string>(
    BIOMES[8].animals[BIOMES[8].animals.length - 1].name
  );

  const activeBiome = BIOMES.find((b) => b.id === activeBiomeId) ?? BIOMES[0];
  const activeAnimal =
    activeBiome.animals.find((a) => a.name === selectedAnimalName) ??
    activeBiome.animals[activeBiome.animals.length - 1];

  const handleSelectBiome = (biomeId: string) => {
    setActiveBiomeId(biomeId);
    const nextBiome = BIOMES.find((b) => b.id === biomeId);
    if (nextBiome && nextBiome.animals.length > 0) {
      setSelectedAnimalName(
        nextBiome.animals[nextBiome.animals.length - 1].name
      );
    }
  };

  // Render the exact in-game 3D voxel model on the client (avoids SSR hydration mismatch)
  const [liveVoxelCardImage, setLiveVoxelCardImage] = useState<string>(
    activeBiome.cardImage
  );

  useEffect(() => {
    let cancelled = false;
    const id = requestAnimationFrame(() => {
      if (cancelled) return;
      const rendered = renderAnimalHoloCard(
        activeAnimal.name,
        activeAnimal.rarity,
        activeBiome
      );
      setLiveVoxelCardImage(rendered);
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(id);
    };
  }, [activeAnimal.name, activeAnimal.rarity, activeBiome]);

  return (
    <>
      {/* SLIDE 3: PROBLEM VS SOLUTION — VISUAL SPLIT + HOOK + CTA */}
      <section id="thesis" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial 3D Voxel Illustration */}
          <div className="lg:col-span-6">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121828] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/visual-gameplay-throw.jpg"
                alt="Zoo Toss 3D Voxel Zookeeper launching food across floating islands"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101E]/60 via-transparent to-transparent" />
            </div>
          </div>

          {/* Hook + Clean Contrast + CTA */}
          <div className="lg:col-span-6">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.1] text-[#FFF4DC] sm:text-5xl">
              Play in 3 Seconds.
              <br />
              <span className="text-[#FF7A1A]">No Wallet Wall.</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              Most Web3 games lose 80% of players to downloads, popups, and
              volatile tokens. Zoo Toss opens straight into 3D voxel action—and
              monetizes cleanly in Circle USDC on Base.
            </p>

            <div className="mt-7 grid gap-4 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div>
                <div className="text-sm font-bold text-[#FFF4DC]">
                  Zero Friction Entry
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Instant browser 3D with automatic guest cloud save on first
                  throw.
                </p>
              </div>
              <div>
                <div className="text-sm font-bold text-[#FFF4DC]">
                  Real Stablecoin Rails
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  No speculative token needed—in-app items settle in USDC on
                  Base.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <Magnet padding={35} magnetStrength={4}>
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="voxel-btn-orange inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white"
                >
                  Try Your First Throw Live
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 4: CORE GAMEPLAY LOOP — CLEAN 4-STEP HORIZONTAL FLOW (NO HOLO CARDS) */}
      <section
        id="gameplay"
        className="border-y border-white/10 bg-[#0D1324] py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.1] text-[#FFF4DC] sm:text-5xl">
              Throw Farther. Catch Rarer.{" "}
              <span className="text-[#3CCB5A]">Earn Forever.</span>
            </h2>
            <a
              href="#biomes"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#FFF4DC] transition hover:text-[#FF7A1A]"
            >
              See All 9 Worlds
              <ArrowRight className="h-4 w-4 text-[#FF7A1A]" />
            </a>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_LOOP.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="border-t-2 border-white/15 pt-6 transition-colors hover:border-[#FF7A1A]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className={`h-7 w-7 ${item.color}`} />
                    <span className="font-mono text-2xl font-bold text-white/15">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-5 font-[family-name:var(--font-fredoka)] text-2xl font-bold text-[#FFF4DC]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.line}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Clean Text-Only Mutation Line */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-300">
              {MUTATIONS.map((m) => (
                <span key={m.name} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={
                      m.rainbow
                        ? {
                            background:
                              "linear-gradient(90deg, #FF4B4B, #FFE14D, #3CCB5A, #2F8CFF, #A24BFF)",
                          }
                        : { backgroundColor: m.color }
                    }
                  />
                  <strong className="text-[#FFF4DC]">{m.name}</strong> {m.mult}
                </span>
              ))}
            </div>

            <a
              href={ZOOTOSS_LINKS.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7A1A] hover:underline"
            >
              Test the Loop Live
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* SLIDE 5: 9-BIOME INTERACTIVE EXPLORER — AUTHENTIC IN-GAME 3D VOXEL MODELS IN HOLOCARD */}
      <section id="biomes" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.1] text-[#FFF4DC] sm:text-5xl">
            9 Worlds.{" "}
            <span className="text-[#7CCBFF]">68+ Voxel Beasts.</span>
          </h2>
          <a
            href={ZOOTOSS_LINKS.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#FF7A1A] hover:underline"
          >
            Unlock All 9 Biomes Live
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Clean Underline Biome Selector */}
        <div className="mt-8 flex gap-6 overflow-x-auto border-b border-white/10 pb-3">
          {BIOMES.map((biome) => {
            const isSelected = biome.id === activeBiome.id;
            return (
              <button
                key={biome.id}
                type="button"
                onClick={() => handleSelectBiome(biome.id)}
                className={`cursor-pointer shrink-0 pb-2 text-sm font-bold transition border-b-2 -mb-[13px] ${
                  isSelected
                    ? "border-[#FF7A1A] text-[#FFF4DC]"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                {biome.name}
              </button>
            );
          })}
        </div>

        {/* Visual Biome Stage: Live In-Game 3D Voxel Model inside HoloCard + Clickable Roster */}
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Interactive HoloCard rendered from exact in-game voxel JSON */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <HoloCard
              image={liveVoxelCardImage}
              backImage="/images/card-back-zootoss.jpg"
              alt={`${activeAnimal.name} — ${activeBiome.name} Biome 3D Voxel Model`}
              preset={activeBiome.holoPreset}
              foilColor={activeBiome.accentColor}
              intensity={0.78}
              edgeSparkle={0.85}
              frame={4}
              glare={0.5}
              width={320}
              radius={20}
            />
            <div className="mt-4 text-center">
              <div className="font-[family-name:var(--font-fredoka)] text-lg font-bold text-[#FFF4DC]">
                {activeAnimal.name}
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                Actual in-game 3D voxel model · Hover to tilt · Click to flip
              </p>
            </div>
          </div>

          {/* Right: Biome Hook, Gimmick, Clickable 8-Animal Roster & CTA */}
          <div className="lg:col-span-7">
            <div className="font-mono text-sm font-semibold text-slate-400">
              {activeBiome.range} · Bait: {activeBiome.foods.basic} →{" "}
              {activeBiome.foods.enhanced}
            </div>
            <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-4xl font-bold text-[#FFF4DC]">
              {activeBiome.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {activeBiome.gimmick}
            </p>

            {/* Clickable Clean Roster (Click any animal to inspect its real in-game 3D voxel model) */}
            <div className="mt-7 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {activeBiome.animals.map((animal) => {
                const isSelected = animal.name === activeAnimal.name;
                return (
                  <button
                    key={animal.name}
                    type="button"
                    onClick={() => setSelectedAnimalName(animal.name)}
                    className={`cursor-pointer flex items-center justify-between border-b pb-2.5 pt-1 text-left transition ${
                      isSelected
                        ? "border-[#FF7A1A] text-white"
                        : "border-white/10 text-slate-300 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? "text-[#FF7A1A]" : "text-[#FFF4DC]"
                      }`}
                    >
                      {animal.name}
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: RARITY_DOT[animal.rarity] }}
                      />
                      {animal.rarity}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Magnet padding={30} magnetStrength={4}>
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="voxel-btn-orange inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white"
                >
                  <Gamepad2 className="h-4 w-4" />
                  Play in {activeBiome.name}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
