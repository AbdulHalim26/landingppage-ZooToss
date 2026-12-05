"use client";

import React, { CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowDownRight, ExternalLink, Gamepad2 } from "lucide-react";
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
    idleDelay: "0.8s",
  },
  {
    value: 5000,
    suffix: "m",
    label: "Runway Track",
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    numClass: "text-[#0B0F0D]",
    labelClass: "text-neutral-500",
    idleDelay: "1.6s",
  },
  {
    value: 12,
    suffix: "×",
    label: "Rainbow Boost",
    tileClass: "bg-[#0B0F0D] text-white border-[#0B0F0D]",
    numClass: "text-[#4ADE80]",
    labelClass: "text-neutral-400",
    idleDelay: "2.4s",
  },
];

export default function HeroSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-16 lg:pt-20">
      {/* 1. OPEN FULL-BLEED MASSIVE HOOK (Direct below Navbar, No ASCIIText) */}
      <div className="flex flex-col items-center justify-center pb-10 text-center sm:pb-16">
        <motion.h1
          initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.05] tracking-tight text-[#0B0F0D] sm:text-6xl md:text-7xl lg:text-8xl"
        >
          Play like Roblox.
          <br />
          <span className="text-[#16A34A]">Pay in Stablecoin.</span>
        </motion.h1>

        {/* React Bits RotatingText Dynamic Sub-headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2 text-base font-semibold text-neutral-600 sm:mt-6 sm:gap-2.5 sm:text-xl md:text-2xl"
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
            mainClassName="font-[family-name:var(--font-fredoka)] text-base sm:text-xl md:text-2xl font-bold px-2.5 sm:px-3 py-0.5 rounded-xl"
            rotationInterval={2200}
          />
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-9 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
        >
          <Magnet padding={40} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
            <a
              href={ZOOTOSS_LINKS.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-btn-green bento-btn-green-idle inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto sm:px-8 sm:py-4 sm:text-base"
            >
              <Gamepad2 className="h-5 w-5" />
              Play Live Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          </Magnet>

          <a
            href="#thesis"
            className="bento-btn-black inline-flex w-full items-center justify-center gap-1.5 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto sm:px-7 sm:py-4 sm:text-base"
          >
            Explore Deck
            <ArrowDownRight className="h-4 w-4 text-[#4ADE80]" />
          </a>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-12">
        {/* 2. DEDICATED AUTOPLAY MUTED DEMO VIDEO BENTO TILE */}
        <BentoReveal
          direction="scale"
          delay={0.08}
          className="col-span-2 overflow-hidden rounded-3xl border-2 border-[#0B0F0D] bg-[#0B0F0D] shadow-lg sm:rounded-[2rem] lg:col-span-12"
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

        {/* 3. KPI BENTO ROW — 2x2 on Mobile, 4x1 on Desktop */}
        {HERO_KPIS.map((kpi, idx) => (
          <BentoReveal
            key={kpi.label}
            delay={idx * 0.08}
            className="col-span-1 lg:col-span-3"
          >
            <div
              style={{ "--idle-delay": kpi.idleDelay } as CSSProperties}
              className={`kpi-idle-card h-full rounded-2xl border p-4 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:rounded-3xl sm:p-6 ${kpi.tileClass}`}
            >
              <div
                className={`kpi-idle-num font-[family-name:var(--font-fredoka)] text-3xl font-bold sm:text-4xl md:text-5xl ${kpi.numClass}`}
              >
                <CountUp
                  to={kpi.value}
                  suffix={kpi.suffix}
                  delay={idx * 0.1}
                  duration={1.35}
                  replayOnHover={true}
                />
              </div>
              <div
                className={`mt-1 font-mono text-[10px] font-semibold uppercase tracking-wider sm:mt-1.5 sm:text-xs ${kpi.labelClass}`}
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
