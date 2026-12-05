"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
  Coins,
  Dumbbell,
  ExternalLink,
  Gamepad2,
  Repeat,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import Magnet from "@/components/reactbits/Magnet";
import HoloCard from "@/components/reactbits/HoloCard";
import BentoReveal from "@/components/motion/BentoReveal";
import { BIOMES, ZOOTOSS_LINKS } from "@/data/zootoss";
import { renderAnimalHoloCard } from "@/lib/voxelCardRenderer";

const CORE_LOOP = [
  {
    num: "01",
    title: "Throw",
    icon: Target,
    iconAnim: "loop-icon-target",
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    iconBg: "bg-[#DCFCE7] text-[#16A34A]",
    lineClass: "text-neutral-600",
    line: "Time the meter across a 5,000m runway shaped by wind & biome physics.",
  },
  {
    num: "02",
    title: "Catch & Mutate",
    icon: Sparkles,
    iconAnim: "loop-icon-sparkle",
    tileClass: "bg-[#16A34A] text-white border-[#15803D]",
    iconBg: "bg-white/15 text-white",
    lineClass: "text-green-100",
    line: "Collect 68+ voxel beasts with up to 12× Rainbow income multipliers.",
  },
  {
    num: "03",
    title: "Earn & Train",
    icon: Dumbbell,
    iconAnim: "loop-icon-train",
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    iconBg: "bg-[#DCFCE7] text-[#16A34A]",
    lineClass: "text-neutral-600",
    line: "Live 3D Pen pays passive Cash/min while AFK Pull-Ups scale Power.",
  },
  {
    num: "04",
    title: "Rebirth",
    icon: Repeat,
    iconAnim: "loop-icon-rebirth",
    tileClass: "bg-[#0B0F0D] text-white border-[#0B0F0D]",
    iconBg: "bg-[#22C55E]/20 text-[#4ADE80]",
    lineClass: "text-neutral-300",
    line: "Daily Quests, Bestiary (+5%), and Rebirth Prestige (+50%) loop forever.",
  },
];

const RARITY_DOT: Record<string, string> = {
  Common: "#94A3B8",
  Rare: "#2563EB",
  Epic: "#9333EA",
  Legendary: "#EAB308",
  Mythic: "#10B981",
};

const ANIMAL_STEP_MS = 2000;
const STEPS_PER_BIOME = 3;
const TOTAL_CYCLE_STEPS = BIOMES.length * STEPS_PER_BIOME;
const MANUAL_PAUSE_TICKS = 3; // 3 × 2s = 6s pause after manual click

function getFeaturedIndices(length: number): number[] {
  if (length <= STEPS_PER_BIOME) return Array.from({ length }, (_, i) => i);
  return [0, Math.floor(length / 2), length - 1];
}

export default function PitchSections() {
  // Single clean cycle counter: Lobby -> Farm -> Jungle -> Toxic -> ... -> Galaxy -> Lobby
  const [cycleStep, setCycleStep] = useState<number>(0);
  const [manualAnimalName, setManualAnimalName] = useState<string | null>(null);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);

  const biomesRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const skipTicksRef = useRef<number>(0);

  const isBiomesInView = useInView(biomesRef, { amount: "some" });

  const biomeIndex = Math.floor(cycleStep / STEPS_PER_BIOME) % BIOMES.length;
  const featuredSlot = cycleStep % STEPS_PER_BIOME;
  const activeBiome = BIOMES[biomeIndex] ?? BIOMES[0];
  const featuredIndices = getFeaturedIndices(activeBiome.animals.length);
  const autoAnimalIndex =
    featuredIndices[featuredSlot % featuredIndices.length] ?? 0;

  const activeAnimal =
    (manualAnimalName
      ? activeBiome.animals.find((a) => a.name === manualAnimalName)
      : null) ?? activeBiome.animals[autoAnimalIndex];

  // Auto-cycle every 2s across animals & biomes while visible; only pauses while hovering the HoloCard or briefly after manual click
  useEffect(() => {
    if (!isBiomesInView || isCardHovered) return;

    const timer = setInterval(() => {
      if (
        typeof document !== "undefined" &&
        document.visibilityState !== "visible"
      ) {
        return;
      }
      if (skipTicksRef.current > 0) {
        skipTicksRef.current -= 1;
        return;
      }
      setManualAnimalName(null);
      setCycleStep((prev) => (prev + 1) % TOTAL_CYCLE_STEPS);
    }, ANIMAL_STEP_MS);

    return () => clearInterval(timer);
  }, [isBiomesInView, isCardHovered]);

  // Keep active biome tab centered horizontally on mobile without affecting vertical scroll
  useEffect(() => {
    const container = tabsRef.current;
    const btn = tabButtonRefs.current[biomeIndex];
    if (!container || !btn) return;
    const targetLeft =
      btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [biomeIndex]);

  const handleSelectBiome = (index: number) => {
    skipTicksRef.current = MANUAL_PAUSE_TICKS;
    setCycleStep(index * STEPS_PER_BIOME);
    setManualAnimalName(null);
  };

  const handleSelectAnimal = (name: string) => {
    skipTicksRef.current = MANUAL_PAUSE_TICKS;
    setManualAnimalName(name);
  };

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
      {/* BENTO SECTION 1: THESIS — VISUAL + HOOK + LARGE ILLUSTRATED ICONS */}
      <section id="thesis" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-3.5 sm:gap-4 lg:grid-cols-12">
          {/* Visual Bento Tile with Slow Ken Burns Idle */}
          <BentoReveal
            direction="left"
            className="group relative overflow-hidden rounded-3xl border border-[#DCE6DF] bg-[#0B0F0D] shadow-sm sm:rounded-[2rem] lg:col-span-7"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/visual-gameplay-throw.jpg"
              alt="Zoo Toss 3D Voxel Zookeeper launching food across floating islands"
              className="ken-burns-idle aspect-[16/10] w-full object-cover lg:h-full lg:min-h-[300px]"
            />
          </BentoReveal>

          {/* Hook + CTA Bento Tile (White) */}
          <BentoReveal
            direction="right"
            delay={0.08}
            className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-[1.08] text-[#0B0F0D] sm:text-4xl">
                Play in 3 Seconds.
                <br />
                <span className="text-[#16A34A]">No Wallet Wall.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4">
                Most Web3 games lose 80% of players to downloads and popups. Zoo
                Toss opens straight into 3D voxel play—and settles revenue in
                Circle USDC on Base.
              </p>
            </div>

            <div className="mt-6 sm:mt-8">
              <Magnet padding={30} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-green inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto"
                >
                  Try Your First Throw Live
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </BentoReveal>

          {/* 2 Complementary Sub-Bento Tiles with Large Illustrated Icons */}
          <BentoReveal
            delay={0.1}
            className="relative overflow-hidden rounded-3xl border border-[#15803D] bg-[#16A34A] p-5 text-white sm:p-7 lg:col-span-6"
          >
            <Zap
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 text-white/10 sm:h-36 sm:w-36"
            />
            <div className="relative z-10 flex items-center gap-4 sm:gap-5">
              <div className="float-idle flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white shadow-inner backdrop-blur-sm sm:h-16 sm:w-16">
                <Zap className="h-7 w-7 sm:h-9 sm:w-9" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-fredoka)] text-xl font-bold sm:text-2xl">
                  Zero Friction Entry
                </div>
                <p className="mt-1 text-xs leading-relaxed text-green-100 sm:text-sm">
                  Instant browser 3D with automatic guest cloud save on your
                  very first throw.
                </p>
              </div>
            </div>
          </BentoReveal>

          <BentoReveal
            delay={0.18}
            className="relative overflow-hidden rounded-3xl border border-[#0B0F0D] bg-[#0B0F0D] p-5 text-white sm:p-7 lg:col-span-6"
          >
            <Coins
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 text-[#4ADE80]/10 sm:h-36 sm:w-36"
            />
            <div className="relative z-10 flex items-center gap-4 sm:gap-5">
              <div
                style={{ animationDelay: "1.2s" }}
                className="float-idle flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#22C55E]/20 text-[#4ADE80] shadow-inner sm:h-16 sm:w-16"
              >
                <Coins className="h-7 w-7 sm:h-9 sm:w-9" />
              </div>
              <div>
                <div className="font-[family-name:var(--font-fredoka)] text-xl font-bold text-[#4ADE80] sm:text-2xl">
                  Real Stablecoin Rails
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-300 sm:text-sm">
                  No speculative token needed—in-app items settle directly in
                  Circle USDC on Base.
                </p>
              </div>
            </div>
          </BentoReveal>
        </div>
      </section>

      {/* BENTO SECTION 2: CORE LOOP — 4 BENTO TILES WITH THEMATIC ICON IDLE ANIMATIONS */}
      <section id="gameplay" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-12">
          {/* Header Bento Tile */}
          <BentoReveal className="bento-tile flex flex-col justify-between gap-3 p-6 sm:col-span-2 sm:p-8 md:flex-row md:items-end lg:col-span-12">
            <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-[1.08] text-[#0B0F0D] sm:text-4xl md:text-5xl">
              Throw Farther. Catch Rarer.{" "}
              <span className="text-[#16A34A]">Earn Forever.</span>
            </h2>
            <a
              href="#biomes"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#0B0F0D] transition hover:text-[#16A34A]"
            >
              See All 9 Worlds
              <ArrowRight className="h-4 w-4 text-[#16A34A]" />
            </a>
          </BentoReveal>

          {/* 4 Loop Bento Cards */}
          {CORE_LOOP.map((item, idx) => {
            const Icon = item.icon;
            return (
              <BentoReveal
                key={item.num}
                delay={idx * 0.09}
                className="lg:col-span-3"
              >
                <div
                  className={`h-full rounded-3xl border p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:p-6 ${item.tileClass}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.iconBg}`}
                    >
                      <Icon className={`h-6 w-6 ${item.iconAnim}`} />
                    </div>
                    <span className="font-mono text-xl font-bold opacity-30">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-fredoka)] text-xl font-bold sm:mt-5 sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className={`mt-1.5 text-sm leading-relaxed sm:mt-2 ${item.lineClass}`}>
                    {item.line}
                  </p>
                </div>
              </BentoReveal>
            );
          })}
        </div>
      </section>

      {/* BENTO SECTION 3: 9 BIOMES — AUTO-CYCLING LOBBY -> GALAXY + ANIMAL ROTATION IN HOLOCARD */}
      <section
        id="biomes"
        ref={biomesRef}
        className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="grid gap-3.5 sm:gap-4 lg:grid-cols-12">
          {/* Header + Clean Auto-Cycling Biome Tabs Tile */}
          <BentoReveal className="bento-tile p-5 sm:p-7 lg:col-span-12">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-[1.08] text-[#0B0F0D] sm:text-4xl md:text-5xl">
                9 Worlds.{" "}
                <span className="text-[#16A34A]">68+ Voxel Beasts.</span>
              </h2>
              <a
                href={ZOOTOSS_LINKS.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#16A34A] hover:underline"
              >
                Unlock All 9 Biomes Live
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>

            <div
              ref={tabsRef}
              className="no-scrollbar relative mt-5 flex w-full min-w-0 gap-5 overflow-x-auto border-b border-[#DCE6DF] pb-3 sm:mt-6 sm:gap-6"
            >
              {BIOMES.map((biome, index) => {
                const isSelected = index === biomeIndex;
                return (
                  <button
                    key={biome.id}
                    ref={(el) => {
                      tabButtonRefs.current[index] = el;
                    }}
                    type="button"
                    onClick={() => handleSelectBiome(index)}
                    className={`relative cursor-pointer shrink-0 pb-2 text-sm font-bold transition ${
                      isSelected
                        ? "text-[#0B0F0D]"
                        : "text-neutral-400 hover:text-neutral-700"
                    }`}
                  >
                    {biome.name}
                    {isSelected && (
                      <span className="absolute -bottom-[13px] left-0 right-0 h-[2.5px] overflow-hidden bg-[#DCE6DF]">
                        <motion.span
                          key={`${biome.id}-${isCardHovered ? "paused" : "run"}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: isCardHovered
                              ? 0.2
                              : (ANIMAL_STEP_MS * STEPS_PER_BIOME) / 1000,
                            ease: "linear",
                          }}
                          style={{ transformOrigin: "left" }}
                          className="block h-full w-full bg-[#16A34A]"
                        />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </BentoReveal>

          {/* Left Bento Tile (Black Contrast Stage for Glowing HoloCard) */}
          <BentoReveal
            direction="left"
            className="flex flex-col items-center justify-center rounded-3xl border border-[#0B0F0D] bg-[#0B0F0D] p-6 shadow-md sm:rounded-[2rem] sm:p-8 lg:col-span-5"
          >
            <div
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setIsCardHovered(true);
              }}
              onPointerLeave={() => setIsCardHovered(false)}
              className="flex w-full max-w-[260px] justify-center sm:max-w-[305px]"
            >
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
                width={305}
                radius={20}
              />
            </div>
            <motion.div
              key={activeAnimal.name}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="mt-4 text-center sm:mt-5"
            >
              <div className="font-[family-name:var(--font-fredoka)] text-lg font-bold text-white sm:text-xl">
                {activeAnimal.name}
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-400">
                In-game 3D voxel model · Tap card to flip
              </p>
            </motion.div>
          </BentoReveal>

          {/* Right Bento Tile (White: Biome Info + Clickable 8-Animal Roster + CTA) */}
          <BentoReveal
            direction="right"
            delay={0.08}
            className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <motion.div
              key={activeBiome.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="font-mono text-xs font-semibold text-neutral-500">
                {activeBiome.range} · Bait: {activeBiome.foods.basic} →{" "}
                {activeBiome.foods.enhanced}
              </div>
              <h3 className="mt-2 font-[family-name:var(--font-fredoka)] text-3xl font-bold text-[#0B0F0D] sm:text-4xl">
                {activeBiome.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {activeBiome.gimmick}
              </p>

              {/* Clickable Roster */}
              <div className="mt-6 grid gap-x-6 gap-y-2 sm:mt-7 sm:grid-cols-2">
                {activeBiome.animals.map((animal) => {
                  const isSelected = animal.name === activeAnimal.name;
                  return (
                    <button
                      key={animal.name}
                      type="button"
                      onClick={() => handleSelectAnimal(animal.name)}
                      className={`cursor-pointer flex min-h-[42px] items-center justify-between border-b pb-2 pt-1 text-left transition ${
                        isSelected
                          ? "border-[#16A34A]"
                          : "border-[#E2EBE5] hover:border-neutral-400"
                      }`}
                    >
                      <span
                        className={`text-sm font-bold ${
                          isSelected ? "text-[#16A34A]" : "text-[#0B0F0D]"
                        }`}
                      >
                        {animal.name}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-neutral-500">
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
            </motion.div>

            <div className="mt-7 sm:mt-8">
              <Magnet padding={30} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-green inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto sm:py-3"
                >
                  <Gamepad2 className="h-4 w-4" />
                  Play in {activeBiome.name}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>
            </div>
          </BentoReveal>
        </div>
      </section>
    </>
  );
}
