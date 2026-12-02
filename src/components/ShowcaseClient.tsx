"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/config/profile";
import { DICT, Lang } from "@/config/i18n";
import { Navbar } from "./bento/Navbar";
import { HeroCard } from "./bento/HeroCard";
import { AboutCard } from "./bento/AboutCard";
import { ExperienceCard } from "./bento/ExperienceCard";
import { SkillsCard } from "./bento/SkillsCard";
import { VerstappenCard } from "./bento/VerstappenCard";
import { SocialLinksCard } from "./bento/SocialLinksCard";
import { BentoCard } from "./bento/BentoCard";
import { Toast } from "./bento/Toast";

export function ShowcaseClient() {
  const [lang, setLang] = useState<Lang>("tr");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem("ba-lang");
    if (saved === "en" || saved === "tr") setLang(saved);
  }, []);

  const handleLangChange = (next: Lang) => {
    setLang(next);
    localStorage.setItem("ba-lang", next);
    document.documentElement.lang = next;
  };

  const t = DICT[lang];

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  return (
    <div className="relative min-h-screen pb-16 pt-4">
      <Navbar lang={lang} onLangChange={handleLangChange} />

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-4 sm:px-6">
        {/* Section 1: Standalone Hero */}
        <HeroCard />

        {/* Section 2: Separated Info Blocks */}
        <section id="hakkimda" className="flex scroll-mt-24 flex-col gap-6">
          <div className="px-1">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
              01 // HAKKIMDA &amp; BİLGİ
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
              Profil &amp; Teknik Odak
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[7fr_5fr]">
            <AboutCard />
            <SkillsCard />
          </div>

          <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            <BentoCard delay={0.15} className="!p-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.18em] text-telemetry">
                    EĞİTİM
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-400">
                    {PROFILE.educationPeriod}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {PROFILE.university}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    {PROFILE.department} · {PROFILE.grade} Öğrencisi
                  </p>
                </div>
              </div>
            </BentoCard>

            <BentoCard delay={0.18} className="!p-6">
              <div className="flex flex-col gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-solar">
                  DİLLER &amp; KONUM
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PROFILE.skills.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-xl border border-white/10 bg-[#0D1017] px-3 py-2.5 text-xs"
                    >
                      <div className="font-semibold text-white">{lang.name}</div>
                      <div className="text-[11px] text-slate-400">{lang.level}</div>
                    </div>
                  ))}
                  <div className="rounded-xl border border-white/10 bg-[#0D1017] px-3 py-2.5 text-xs">
                    <div className="font-semibold text-white">Ankara</div>
                    <div className="text-[11px] text-slate-400">Türkiye</div>
                  </div>
                </div>
              </div>
            </BentoCard>
          </div>
        </section>

        {/* Section 3: 3 Independent Floating Experience Cards */}
        <ExperienceCard />

        {/* Section 4: Refleks Arenası */}
        <section className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end justify-between gap-4 px-1">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-solar">
                03 // ETKİLEŞİMLİ PİT ALANI
              </span>
              <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-white">
                Refleks Arenası
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Işıklar sönünce tepki ver, 5 saniyede pit stop rekorunu kır ve kullanıcı adınla canlı sıralamaya gir.
              </p>
            </div>
            <span className="rounded-lg border border-solar/40 bg-solar/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-300">
              GOAT · MAX VERSTAPPEN #1
            </span>
          </div>
          <VerstappenCard onNotify={showToast} />
        </section>

        {/* Section 5: 4 Completely Independent Social Cards */}
        <SocialLinksCard onNotify={showToast} />
      </main>

      <footer className="mx-auto mt-16 max-w-6xl px-4 text-center sm:px-6">
        <div className="rounded-2xl border border-white/5 bg-white/[0.02] px-4 py-4 font-mono text-xs text-slate-500">
          {t.footer}
        </div>
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}
