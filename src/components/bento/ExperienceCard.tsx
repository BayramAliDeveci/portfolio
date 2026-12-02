"use client";

import React from "react";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

export function ExperienceCard() {
  return (
    <section id="deneyim" className="flex scroll-mt-24 flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div className="space-y-1">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-telemetry">
            02 // DENEYİM &amp; TOPLULUK
          </span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Yolculuğum
          </h2>
        </div>
        <span className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-400">
          {PROFILE.experiences.length} KAYIT · 2024–2026
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {PROFILE.experiences.map((item, idx) => (
          <BentoCard key={item.id} delay={0.12 + idx * 0.04}>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg border border-telemetry/30 bg-telemetry/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-telemetry">
                  {item.tag}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {item.period}
                </span>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  {item.organization}
                </h3>
                <div className="mt-1 text-xs font-semibold text-solar">
                  {item.role}
                </div>
              </div>
              <p className="text-xs leading-relaxed text-slate-300">
                {item.summary}
              </p>
            </div>
          </BentoCard>
        ))}
      </div>
    </section>
  );
}
