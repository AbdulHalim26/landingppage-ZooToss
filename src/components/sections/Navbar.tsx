"use client";

import React, { useState } from "react";
import { ExternalLink, Menu, X } from "lucide-react";
import { ZOOTOSS_LINKS } from "@/data/zootoss";

const NAV_ITEMS = [
  { label: "Thesis", href: "#thesis" },
  { label: "Loop", href: "#gameplay" },
  { label: "Biomes", href: "#biomes" },
  { label: "USDC Shop", href: "#economy" },
  { label: "Roadmap", href: "#roadmap" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B101E]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#1B2233] bg-[#FF7A1A] shadow-[0_3px_0_#C2560B] transition-transform group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
              <circle cx="16" cy="18" r="7" fill="#FFF4DC" stroke="#1B2233" strokeWidth="2.5" />
              <circle cx="10" cy="10" r="3" fill="#FFF4DC" stroke="#1B2233" strokeWidth="2" />
              <circle cx="22" cy="10" r="3" fill="#FFF4DC" stroke="#1B2233" strokeWidth="2" />
            </svg>
          </div>
          <span className="font-[family-name:var(--font-luckiest)] text-lg tracking-wide text-[#FFF4DC]">
            ZOO TOSS
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-[#FFF4DC]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex">
          <a
            href={ZOOTOSS_LINKS.liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="voxel-btn-orange inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-white"
          >
            Play Demo
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0B101E]/95 px-4 pb-4 pt-2 md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href={ZOOTOSS_LINKS.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="voxel-btn-orange mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
            >
              Play Demo
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
