"use client";

import React, { useEffect, useState } from "react";
import { GraduationCap, MapPin, Radio } from "lucide-react";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

export function NowCard() {
  const [clock, setClock] = useState<string>("--:--:--");

  useEffect(() => {
    const tick = () => {
      const formatted = new Intl.DateTimeFormat("tr-TR", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setClock(formatted);
    };

    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <BentoCard
      delay={0.3}
      className="lg:col-span-3 flex flex-col justify-between"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-telemetry">
            06 // ŞU AN
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.now.status}
          </span>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-[#0B0E14] p-3.5">
            <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-crimson" />
              <span>ANKARA SAATİ</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-white">
              {clock}
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5">
              <GraduationCap className="h-4 w-4 shrink-0 text-telemetry" />
              <div>
                <div className="text-[11px] text-slate-400">Eğitim</div>
                <div className="font-medium text-slate-100">
                  {PROFILE.now.education}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5">
              <Radio className="h-4 w-4 shrink-0 text-solar" />
              <div>
                <div className="text-[11px] text-slate-400">Odak</div>
                <div className="font-medium text-slate-100">
                  {PROFILE.now.focus}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
