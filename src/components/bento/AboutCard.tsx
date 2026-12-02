"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

export function AboutCard() {
  const [selectedId, setSelectedId] = useState<string>(PROFILE.vibeTraits[0].id);
  const activeTrait =
    PROFILE.vibeTraits.find((t) => t.id === selectedId) ?? PROFILE.vibeTraits[0];

  return (
    <BentoCard
      id="hakkimda"
      delay={0.12}
      className="flex flex-col justify-between"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="space-y-3">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
            01 // HAKKIMDA
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            {PROFILE.aboutTitle}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">
            {PROFILE.aboutText}
          </p>
        </div>

        <div className="space-y-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="İlgi alanları">
            {PROFILE.vibeTraits.map((trait) => {
              const isSelected = trait.id === selectedId;
              return (
                <button
                  key={trait.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(trait.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson ${
                    isSelected
                      ? "bg-crimson text-white shadow-md shadow-crimson/25"
                      : "border border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {trait.label}
                </button>
              );
            })}
          </div>

          <div className="min-h-[54px] rounded-2xl border border-white/10 bg-[#0D1017] px-3.5 py-2.5">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeTrait.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="text-xs leading-relaxed text-slate-300"
              >
                {activeTrait.note}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
