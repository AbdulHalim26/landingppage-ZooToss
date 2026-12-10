"use client";

import React, { CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ExternalLink, Gamepad2 } from "lucide-react";
import ASCIIText from "@/components/reactbits/ASCIIText";
import RotatingText from "@/components/reactbits/RotatingText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import BentoReveal from "@/components/motion/BentoReveal";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

const HERO_KPIS = [
  {
    value: 9,
    suffix: "",
    label: "3D Biomes",
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    numClass: "text-[#16A34A]",
    labelClass: "text-neutral-500",
    idleDelay: "0s",
  },
  {
    value: 68,
    suffix: "+",
    label: "Voxel Species",
    tileClass: "bg-[#16A34A] text-white border-[#15803D]",
    numClass: "text-white",
    labelClass: "text-green-100",
    idleDelay: "1.6s",
  },
  {
    value: 5000,
    suffix: "m",
    label: "Runway Track",
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    numClass: "text-[#0B0F0D]",
    labelClass: "text-neutral-500",
    idleDelay: "3.2s",
  },
  {
    value: 12,
    suffix: "×",
    label: "Rainbow Boost",
    tileClass: "bg-[#0B0F0D] text-white border-[#0B0F0D]",
    numClass: "text-[#4ADE80]",
    labelClass: "text-neutral-400",
    idleDelay: "4.8s",
  },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-6 pt-10 sm:px-6 sm:pt-14">
      {/* 1. OPEN FULL-BLEED MASSIVE HOOK (Choreographed Entrance Cascade) */}
      <div className="flex flex-col items-center justify-center pb-12 text-center sm:pb-16">
        {/* React Bits ASCIIText Main Title in Black & Green */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[160px] w-full max-w-5xl sm:h-[240px]"
        >
          <ASCIIText
            text="ZOO TOSS"
            asciiFontSize={7}
            colors={["#16A34A", "#22C55E", "#0B0F0D"]}
            textColor="#0B0F0D"
            textScale={1.25}
            blocks={0.88}
            waves={0.75}
            waveSpeed={0.9}
            chroma={0.5}
            tilt={0.85}
            hueShift={0.25}
            scramble={0.45}
            clickRipple
            idle
            interactive
          />
        </motion.div>

        {/* Massive Primary Investor Hook */}
        <motion.h1
          initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-2 max-w-5xl font-[family-name:var(--font-fredoka)] text-5xl font-bold leading-[1.02] tracking-tight text-[#0B0F0D] sm:text-7xl lg:text-8xl"
        >
          Play like Roblox.
          <br />
          <span className="text-[#16A34A]">Pay in Stablecoin.</span>
        </motion.h1>

        {/* React Bits RotatingText Dynamic Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-lg font-semibold text-neutral-600 sm:text-2xl"
        >
          <span>3D Voxel Web3 Game ·</span>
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
            highlightColor="#16A34A"
            staggerFrom="last"
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-0.5"
            mainClassName="font-[family-name:var(--font-fredoka)] text-lg sm:text-2xl font-bold px-3 py-0.5 rounded-xl"
            rotationInterval={2200}
          />
        </motion.div>

        {/* CTAs (Primary button includes soft breathing green idle glow) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Magnet padding={40} magnetStrength={4}>
            <a
              href={ZOOTOSS_LINKS.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-btn-green bento-btn-green-idle inline-flex items-center gap-2 rounded-2xl px-8 py-4 text-base font-bold text-white"
            >
              <Gamepad2 className="h-5 w-5" />
              Play Live Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          </Magnet>

          <a
            href="#thesis"
            className="bento-btn-black inline-flex items-center gap-1.5 rounded-2xl px-7 py-4 text-base font-bold text-white"
          >
            Explore Deck
            <ArrowDownRight className="h-4 w-4 text-[#4ADE80]" />
          </a>
        </motion.div>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* 2. DEDICATED AUTOPLAY MUTED DEMO VIDEO BENTO TILE */}
        <BentoReveal
          direction="scale"
          delay={0.1}
          className="overflow-hidden rounded-[2rem] border-2 border-[#0B0F0D] bg-[#0B0F0D] shadow-lg lg:col-span-12"
        >
          <video
            src="/video/demo.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            className="aspect-video w-full object-cover"
          />
        </BentoReveal>

        {/* 3. KPI BENTO ROW — Gaya A: Staggered CountUp Entrance + Periodic Sheen & Pulse Idle + Hover Replay */}
        {HERO_KPIS.map((kpi, idx) => (
          <BentoReveal
            key={kpi.label}
            delay={idx * 0.09}
            className="lg:col-span-3"
          >
            <div
              style={{ "--idle-delay": kpi.idleDelay } as CSSProperties}
              className={`kpi-idle-card h-full rounded-3xl border p-6 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1 ${kpi.tileClass}`}
            >
              <div
                className={`kpi-idle-num font-[family-name:var(--font-fredoka)] text-4xl font-bold sm:text-5xl ${kpi.numClass}`}
              >
                <CountUp
                  to={kpi.value}
                  suffix={kpi.suffix}
                  delay={idx * 0.11}
                  duration={1.45}
                  replayOnHover={true}
                />
              </div>
              <div
                className={`mt-1.5 font-mono text-xs font-semibold uppercase tracking-wider ${kpi.labelClass}`}
              >
                {kpi.label}
              </div>
            </div>
          </BentoReveal>
        ))}
      </div>
    </section>
  );
}
