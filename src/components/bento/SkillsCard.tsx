"use client";

import React from "react";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

export function SkillsCard() {
  return (
    <BentoCard id="yetenekler" delay={0.12} className="flex flex-col justify-between">
      <div className="flex flex-col gap-5">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-solar">
            TEKNİK ALTYAPI
          </div>
          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-white">
            Kullandığım Araçlar
          </h3>
        </div>

        <div className="space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Diller &amp; Çerçeveler
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE.skills.primary.map((skill) => (
              <span
                key={skill}
                className="rounded-xl border border-crimson/35 bg-crimson/10 px-3 py-1.5 font-mono text-xs font-semibold text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            Çalışma Alanları
          </div>
          <div className="flex flex-wrap gap-2">
            {PROFILE.skills.domains.map((domain) => (
              <span
                key={domain}
                className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {domain}
              </span>
            ))}
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
