"use client";

import React from "react";
import { ArrowRight, ExternalLink, Gamepad2, GitBranch } from "lucide-react";
import DecryptedText from "@/components/reactbits/DecryptedText";
import Magnet from "@/components/reactbits/Magnet";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

const COMPACT_ROADMAP = [
  {
    phase: "Now · v0.18.2",
    accent: "text-[#3CCB5A]",
    items: [
      "9 biomes & 68+ voxel species live",
      "Guest cloud save + SIWE wallet sync",
      "Base Sepolia USDC Shop live",
    ],
  },
  {
    phase: "Next · Mainnet",
    accent: "text-[#FFC21A]",
    items: [
      "Base Mainnet real USDC settlement",
      "v3 expansion to 100+ animals",
      "Gasless Smart Wallet onboarding",
    ],
  },
  {
    phase: "Scale · Ecosystem",
    accent: "text-[#19E6C1]",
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
      {/* SLIDE 6: LIVE BASE USDC MONETIZATION — VISUAL + HOOK + CTA */}
      <section
        id="economy"
        className="border-y border-white/10 bg-[#0D1324] py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Hook + Clean Pricing + CTAs */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.1] text-[#FFF4DC] sm:text-5xl">
                Real Stablecoin Revenue.{" "}
                <span className="text-[#7CCBFF]">Live on Base.</span>
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Players buy boosts directly in Circle USDC through our deployed
                smart contract—transparent, instant, and ready for Mainnet.
              </p>

              {/* Clean 2-Item Price List */}
              <div className="mt-8 space-y-4 border-y border-white/10 py-6">
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-base font-bold text-[#FFF4DC]">
                      Power Boost
                    </div>
                    <div className="text-xs text-slate-400">
                      +25% Current Throw Power
                    </div>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#3CCB5A]">
                    $0.10 USDC
                  </div>
                </div>

                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-base font-bold text-[#FFF4DC]">
                      Legendary Bait
                    </div>
                    <div className="text-xs text-slate-400">
                      Targets Mythic &amp; Giant Bosses
                    </div>
                  </div>
                  <div className="font-mono text-lg font-bold text-[#FFC21A]">
                    $0.50 USDC
                  </div>
                </div>
              </div>

              {/* Contract Reference */}
              <div className="mt-5 font-mono text-xs text-slate-400">
                Contract:{" "}
                <DecryptedText
                  text={ZOOTOSS_LINKS.shopContract}
                  className="break-all text-slate-200"
                />
              </div>

              {/* Dual CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Magnet padding={35} magnetStrength={4}>
                  <a
                    href={ZOOTOSS_LINKS.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="voxel-btn-orange inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-white"
                  >
                    Open Live USDC Shop
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Magnet>

                <a
                  href={ZOOTOSS_LINKS.basescanShop}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7CCBFF] hover:underline"
                >
                  Verify on Basescan
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Right 3D Voxel Shop Illustration */}
            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121828] shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/visual-usdc-shop.jpg"
                  alt="Zoo Toss Base USDC Voxel Shop Vault"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101E]/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 7: ROADMAP & FINAL CTA — VISUAL PORTAL + HOOK + CTA */}
      <section id="roadmap" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Visual Portal Illustration */}
          <div className="lg:col-span-5">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#121828] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/visual-roadmap-portal.jpg"
                alt="Zoo Toss Cosmic Expansion Portal to Base Mainnet"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B101E]/60 via-transparent to-transparent" />
            </div>
            <div className="mt-4 font-mono text-xs text-slate-400">
              Engineered with Three.js · Supabase · Base L2 · Circle USDC
            </div>
          </div>

          {/* Right Hook + 3-Column Timeline */}
          <div className="lg:col-span-7">
            <h2 className="font-[family-name:var(--font-fredoka)] text-4xl font-bold leading-[1.1] text-[#FFF4DC] sm:text-5xl">
              18 Releases Shipped.{" "}
              <span className="text-[#19E6C1]">Base Mainnet Next.</span>
            </h2>

            <div className="mt-9 grid gap-8 sm:grid-cols-3">
              {COMPACT_ROADMAP.map((r) => (
                <div key={r.phase}>
                  <h3
                    className={`font-[family-name:var(--font-fredoka)] text-lg font-bold ${r.accent}`}
                  >
                    {r.phase}
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-slate-300">
                    {r.items.map((item) => (
                      <li key={item} className="leading-snug">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Final Action Row */}
            <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-white/10 pt-8">
              <Magnet padding={35} magnetStrength={4}>
                <a
                  href={ZOOTOSS_LINKS.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="voxel-btn-orange inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-base font-bold text-white"
                >
                  <Gamepad2 className="h-5 w-5" />
                  Play Zoo Toss Live
                </a>
              </Magnet>

              <a
                href={ZOOTOSS_LINKS.referenceRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-200 transition hover:text-[#FFF4DC]"
              >
                <GitBranch className="h-4 w-4 text-[#3CCB5A]" />
                Inspect Source on GitHub
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#080C17] py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 text-xs text-slate-500 sm:px-6">
          <span className="font-[family-name:var(--font-luckiest)] text-sm text-[#FFF4DC]">
            ZOO TOSS
          </span>
          <span>Next.js · React Bits · {ZOOTOSS_LINKS.version}</span>
        </div>
      </footer>
    </>
  );
}
