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
    <header className="sticky top-0 z-50 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-2xl border border-[#DCE6DF] bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-xl sm:px-5">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[#0B0F0D] bg-[#22C55E] shadow-[0_3px_0_#0B0F0D] transition-transform group-hover:scale-105">
            <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
              <circle cx="16" cy="18" r="7" fill="#FFFFFF" stroke="#0B0F0D" strokeWidth="2.5" />
              <circle cx="10" cy="10" r="3" fill="#FFFFFF" stroke="#0B0F0D" strokeWidth="2" />
              <circle cx="22" cy="10" r="3" fill="#FFFFFF" stroke="#0B0F0D" strokeWidth="2" />
            </svg>
          </div>
          <span className="font-[family-name:var(--font-luckiest)] text-lg tracking-wide text-[#0B0F0D]">
            ZOO TOSS
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-neutral-600 transition-colors hover:text-[#16A34A]"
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
            className="bento-btn-black inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold text-white"
          >
            Play Demo
            <ExternalLink className="h-3.5 w-3.5 text-[#4ADE80]" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE6DF] bg-[#F4F7F5] text-[#0B0F0D] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#DCE6DF] bg-white p-4 shadow-lg md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-neutral-700 hover:bg-[#F4F7F5] hover:text-[#16A34A]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={ZOOTOSS_LINKS.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-btn-green mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white"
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
