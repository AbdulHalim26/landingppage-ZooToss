"use client";

import React, { CSSProperties } from "react";
import { ArrowRight, ExternalLink, Gamepad2, GitBranch } from "lucide-react";
import DecryptedText from "@/components/reactbits/DecryptedText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import BentoReveal from "@/components/motion/BentoReveal";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

const COMPACT_ROADMAP = [
  {
    phase: "Now · v0.18.2",
    isLive: true,
    tileClass: "bg-[#16A34A] text-white border-[#15803D]",
    titleClass: "text-white",
    itemClass: "text-green-100",
    items: [
      "9 biomes & 68+ voxel species live",
      "Guest cloud save + SIWE wallet sync",
      "Base Sepolia USDC Shop live",
    ],
  },
  {
    phase: "Next · Mainnet",
    isLive: false,
    tileClass: "bg-white text-[#0B0F0D] border-[#DCE6DF]",
    titleClass: "text-[#16A34A]",
    itemClass: "text-neutral-600",
    items: [
      "Base Mainnet real USDC settlement",
      "v3 expansion to 100+ animals",
      "Gasless Smart Wallet onboarding",
    ],
  },
  {
    phase: "Scale · Ecosystem",
    isLive: false,
    tileClass: "bg-[#0B0F0D] text-white border-[#0B0F0D]",
    titleClass: "text-[#4ADE80]",
    itemClass: "text-neutral-300",
    items: [
      "v4 roster & Zookeeper cosmetics",
      "P2P rare pet trading in USDC",
      "PWA & Telegram / Farcaster Mini-App",
    ],
  },
];

export default function EconomyAndRoadmap() {
  return (
    <>
      {/* BENTO SECTION 4: LIVE BASE USDC MONETIZATION */}
      <section id="economy" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="grid gap-3.5 sm:gap-4 lg:grid-cols-12">
          {/* Left Hook + Contract + CTAs Bento Tile */}
          <BentoReveal
            direction="left"
            className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-[1.08] text-[#0B0F0D] sm:text-4xl md:text-5xl">
                Real Stablecoin Revenue.{" "}
                <span className="text-[#16A34A]">Live on Base.</span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:mt-4">
                Players buy boosts directly in Circle USDC through our deployed
                smart contract—transparent, instant, and Mainnet-ready.
              </p>

              <div className="mt-5 rounded-2xl border border-[#DCE6DF] bg-[#F4F7F5] px-3.5 py-3 font-mono text-[11px] text-neutral-600 sm:mt-6 sm:px-4 sm:text-xs">
                Contract:{" "}
                <DecryptedText
                  text={ZOOTOSS_LINKS.shopContract}
                  className="break-all font-semibold text-[#0B0F0D]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Magnet padding={30} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-green inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto"
                >
                  Open Live USDC Shop
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Magnet>

              <a
                href={ZOOTOSS_LINKS.basescanShop}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2 text-sm font-bold text-[#0B0F0D] hover:text-[#16A34A] sm:justify-start sm:py-0"
              >
                Verify on Basescan
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </BentoReveal>

          {/* Right Visual Illustration Bento Tile with Slow Ken Burns Idle */}
          <BentoReveal
            direction="right"
            delay={0.08}
            className="group relative overflow-hidden rounded-3xl border border-[#DCE6DF] bg-[#0B0F0D] shadow-sm sm:rounded-[2rem] lg:col-span-6"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/visual-usdc-shop.jpg"
              alt="Zoo Toss Base USDC Voxel Shop Vault"
              className="ken-burns-idle aspect-[16/10] w-full object-cover lg:h-full lg:min-h-[280px]"
            />
          </BentoReveal>

          {/* 2 SKU Bento Tiles with Subtle Periodic Sheen & Decimal Idle CountUp */}
          <BentoReveal delay={0.1} className="lg:col-span-6">
            <div
              style={{ "--idle-delay": "0.5s" } as CSSProperties}
              className="kpi-idle-card bento-tile flex flex-wrap items-center justify-between gap-3 p-5 sm:p-6"
            >
              <div>
                <div className="font-[family-name:var(--font-fredoka)] text-lg font-bold text-[#0B0F0D] sm:text-xl">
                  Power Boost
                </div>
                <div className="text-xs text-neutral-500">
                  +25% Current Throw Power
                </div>
              </div>
              <div className="font-mono text-xl font-bold text-[#16A34A] sm:text-2xl">
                <CountUp
                  to={0.1}
                  decimals={2}
                  prefix="$"
                  suffix=" USDC"
                  duration={1.1}
                  idleRepeatMs={4200}
                  replayOnHover={true}
                />
              </div>
            </div>
          </BentoReveal>

          <BentoReveal delay={0.18} className="lg:col-span-6">
            <div
              style={{ "--idle-delay": "2.1s" } as CSSProperties}
              className="kpi-idle-card flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-[#0B0F0D] bg-[#0B0F0D] p-5 text-white sm:p-6"
            >
              <div>
                <div className="font-[family-name:var(--font-fredoka)] text-lg font-bold text-white sm:text-xl">
                  Legendary Bait
                </div>
                <div className="text-xs text-neutral-400">
                  Targets Mythic &amp; Giant Bosses
                </div>
              </div>
              <div className="font-mono text-xl font-bold text-[#4ADE80] sm:text-2xl">
                <CountUp
                  to={0.5}
                  decimals={2}
                  prefix="$"
                  suffix=" USDC"
                  delay={0.2}
                  duration={1.1}
                  idleRepeatMs={4200}
                  replayOnHover={true}
                />
              </div>
            </div>
          </BentoReveal>
        </div>
      </section>

      {/* BENTO SECTION 5: ROADMAP & FINAL CTA */}
      <section id="roadmap" className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10">
        <div className="grid gap-3.5 sm:gap-4 lg:grid-cols-12">
          {/* Left Visual Portal Tile with Slow Ken Burns Idle */}
          <BentoReveal
            direction="left"
            className="group relative overflow-hidden rounded-3xl border border-[#DCE6DF] bg-[#0B0F0D] shadow-sm sm:rounded-[2rem] lg:col-span-5"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/visual-roadmap-portal.jpg"
              alt="Zoo Toss Cosmic Expansion Portal to Base Mainnet"
              className="ken-burns-idle aspect-[16/10] w-full object-cover lg:h-full lg:min-h-[260px]"
            />
          </BentoReveal>

          {/* Right Hook + Final CTA Bento Tile */}
          <BentoReveal
            direction="right"
            delay={0.08}
            className="bento-tile flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h2 className="font-[family-name:var(--font-fredoka)] text-3xl font-bold leading-[1.08] text-[#0B0F0D] sm:text-4xl md:text-5xl">
                18 Releases Shipped.{" "}
                <span className="text-[#16A34A]">Base Mainnet Next.</span>
              </h2>
              <p className="mt-3 font-mono text-xs text-neutral-500">
                Three.js · Supabase · Base L2 · Circle USDC
              </p>
            </div>

            <div className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Magnet padding={30} magnetStrength={4} wrapperClassName="w-full sm:w-auto">
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-btn-green bento-btn-green-idle inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto sm:px-7 sm:text-base"
                >
                  <Gamepad2 className="h-5 w-5" />
                  Play Zoo Toss Live
                </a>
              </Magnet>

              <a
                href={ZOOTOSS_LINKS.referenceRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-btn-black inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white sm:w-auto"
              >
                <GitBranch className="h-4 w-4 text-[#4ADE80]" />
                GitHub Source
              </a>
            </div>
          </BentoReveal>

          {/* 3-Phase Roadmap Bento Row (Green, White, Black) */}
          {COMPACT_ROADMAP.map((r, idx) => (
            <BentoReveal key={r.phase} delay={idx * 0.09} className="lg:col-span-4">
              <div
                className={`h-full rounded-3xl border p-6 shadow-sm transition-transform duration-200 hover:-translate-y-1 sm:p-7 ${r.tileClass}`}
              >
                <h3
                  className={`flex items-center gap-2.5 font-[family-name:var(--font-fredoka)] text-xl font-bold ${r.titleClass}`}
                >
                  {r.isLive && (
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
                    </span>
                  )}
                  {r.phase}
                </h3>
                <ul className={`mt-4 space-y-2.5 text-sm ${r.itemClass}`}>
                  {r.items.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </BentoReveal>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#DCE6DF] bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-neutral-500 sm:flex-row sm:px-6 sm:text-left">
          <span className="font-[family-name:var(--font-luckiest)] text-sm text-[#0B0F0D]">
            ZOO TOSS
          </span>
          <span>Next.js · React Bits · {ZOOTOSS_LINKS.version}</span>
        </div>
      </footer>
    </>
  );
}
