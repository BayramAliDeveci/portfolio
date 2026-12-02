"use client";

import React from "react";
import { ArrowDownRight, Sparkles, Terminal } from "lucide-react";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

export function HeroCard() {
  return (
    <BentoCard
      id="top"
      delay={0.05}
      className="flex flex-col justify-between"
    >
      <div className="flex h-full flex-col justify-between gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.heroBadge}</span>
          </div>

          <span className="hidden items-center gap-1.5 font-mono text-xs text-slate-400 sm:inline-flex">
            <Terminal className="h-3.5 w-3.5 text-crimson" />
            <span>SW_ENG // 2026</span>
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1fr_auto]">
          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {PROFILE.fullName}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.heroTagline}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="hidden md:flex relative h-32 w-32 shrink-0 items-center justify-center rounded-3xl border border-white/10 bg-[#0D1017] shadow-inner"
          >
            <div className="absolute inset-2 rounded-2xl border border-dashed border-crimson/35" />
            <div className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-crimson shadow-[0_0_16px_#FF2442]" />
            <div className="text-center">
              <div className="font-display text-3xl font-bold tracking-tighter text-white">
                {PROFILE.monogram}
                <span className="text-crimson">.</span>
              </div>
              <div className="mt-0.5 font-mono text-[10px] tracking-[0.22em] text-slate-400">
                ANK // 01
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#sosyal"
              className="group inline-flex items-center gap-2 rounded-2xl bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-crimson/25 transition hover:bg-[#ff3652] hover:shadow-crimson/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              <span>Sosyal Medya &amp; Linkler</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#dunyam"
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
            >
              <Sparkles className="h-4 w-4 text-solar" />
              <span>Refleks Arenası&apos;na Git</span>
            </a>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1">
              {PROFILE.location}
            </span>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
