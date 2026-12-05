"use client";

import React from "react";
import { ArrowDownRight, ExternalLink, Gamepad2 } from "lucide-react";
import GridDistortion from "@/components/reactbits/GridDistortion";
import ASCIIText from "@/components/reactbits/ASCIIText";
import RotatingText from "@/components/reactbits/RotatingText";
import ShinyText from "@/components/reactbits/ShinyText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

const HERO_KPIS = [
  { value: 9, suffix: "", label: "3D Biomes", color: "text-[#FF7A1A]" },
  { value: 68, suffix: "+", label: "Voxel Species", color: "text-[#3CCB5A]" },
  { value: 5000, suffix: "m", label: "Runway Track", color: "text-[#FFC21A]" },
  { value: 12, suffix: "×", label: "Rainbow Boost", color: "text-[#19E6C1]" },
];

export default function HeroSection() {
  return (
    <>
      {/* SLIDE 1: VISUAL HERO */}
      <section className="relative flex min-h-[82vh] items-center overflow-hidden border-b border-white/10">
        {/* React Bits WebGL2 GridDistortion Background */}
        <div className="absolute inset-0 z-0">
          <GridDistortion
            imageSrc="/images/hero-voxel-bg.jpg"
            grid={16}
            radius={0.18}
            strength={0.16}
            relaxation={0.95}
            mode="drag"
            softness={0.15}
            chroma={0.25}
            idle={0.32}
            clickRipple={true}
            intro={true}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B101E]/75 via-[#0B101E]/60 to-[#0B101E]" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6">
          {/* Status Pill */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#FF7A1A]/35 bg-[#121828]/85 px-4 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#3CCB5A]" />
            <ShinyText
              text={`${ZOOTOSS_LINKS.version} LIVE · BASE SEPOLIA USDC`}
              speed={3.5}
              className="font-mono text-xs font-semibold tracking-wider"
            />
          </div>

          {/* React Bits ASCIIText Main Title */}
          <div className="relative mx-auto h-[160px] w-full max-w-4xl sm:h-[220px]">
            <ASCIIText
              text="ZOO TOSS"
              asciiFontSize={7}
              colors={["#FF7A1A", "#FFC21A", "#19E6C1"]}
              textColor="#FFF4DC"
              textScale={1.15}
              blocks={0.85}
              waves={0.8}
              waveSpeed={0.9}
              chroma={0.9}
              tilt={0.9}
              hueShift={0.6}
              scramble={0.5}
              clickRipple
              idle
              interactive
            />
          </div>

          {/* React Bits RotatingText Dynamic Sub-headline */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 text-xl font-bold text-[#FFF4DC] sm:text-3xl">
            <span className="font-[family-name:var(--font-fredoka)]">
              3D Voxel Web3 Game ·
            </span>
            <RotatingText
              texts={[
                "Zero Download",
                "Throw & Collect",
                "Live Base USDC",
                "Guest-First Sync",
              ]}
              effect="slide"
              direction="up"
              highlight={true}
              highlightColor="#FF7A1A"
              staggerFrom="last"
              staggerDuration={0.025}
              splitLevelClassName="overflow-hidden pb-0.5"
              mainClassName="font-[family-name:var(--font-fredoka)] text-xl sm:text-3xl font-bold px-3 py-0.5 rounded-xl"
              rotationInterval={2200}
            />
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Magnet padding={40} magnetStrength={4}>
              <a
                href={ZOOTOSS_LINKS.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="voxel-btn-orange inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold text-white"
              >
                <Gamepad2 className="h-5 w-5" />
                Play Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            </Magnet>

            <a
              href="#thesis"
              className="inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-[#121828]/80 px-6 py-3.5 text-sm font-semibold text-[#FFF4DC] backdrop-blur-md transition hover:border-[#FF7A1A]/50"
            >
              Pitch Deck
              <ArrowDownRight className="h-4 w-4 text-[#FF7A1A]" />
            </a>
          </div>
        </div>
      </section>

      {/* SLIDE 2: KPI STRIP (4 BIG NUMBERS, ZERO PARAGRAPHS) */}
      <section className="border-b border-white/10 bg-[#0D1324] py-12">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
          {HERO_KPIS.map((kpi) => (
            <div
              key={kpi.label}
              className="rounded-2xl border border-white/10 bg-[#121828]/80 px-5 py-6 text-center"
            >
              <div
                className={`font-[family-name:var(--font-fredoka)] text-4xl font-bold sm:text-5xl ${kpi.color}`}
              >
                <CountUp to={kpi.value} suffix={kpi.suffix} duration={1.4} />
              </div>
              <div className="mt-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                {kpi.label}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
