"use client";

import React, { useEffect, useState } from "react";
import { PROFILE } from "@/config/profile";
import { DICT, Lang } from "@/config/i18n";

interface NavbarProps {
  lang?: Lang;
  onLangChange?: (lang: Lang) => void;
}

export function Navbar({ lang = "tr", onLangChange }: NavbarProps) {
  const [time, setTime] = useState<string>("--:--");
  const t = DICT[lang];

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("tr-TR", {
        timeZone: PROFILE.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(formatted);
    };
    updateClock();
    const interval = setInterval(updateClock, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-4 z-40 mx-auto mb-6 max-w-6xl px-4 sm:px-6">
      <nav
        aria-label="Ana gezinme"
        className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0E1118]/80 px-4 py-3 backdrop-blur-xl"
      >
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/5 font-display text-sm font-bold tracking-tight text-white ring-1 ring-white/10 transition group-hover:ring-crimson/60">
            {PROFILE.monogram}
            <span className="text-crimson">.</span>
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-white sm:text-base">
            {PROFILE.shortName}
          </span>
        </a>

        <div className="hidden items-center gap-1 sm:flex">
          <a
            href="#hakkimda"
            className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {t.navAbout}
          </a>
          <a
            href="#deneyim"
            className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {t.navExp}
          </a>
          <a
            href="#dunyam"
            className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {t.navArena}
          </a>
          <a
            href="#sosyal"
            className="rounded-xl px-3.5 py-1.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
          >
            {t.navSocial}
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          {onLangChange && (
            <div
              role="group"
              aria-label="Dil seçimi / Language"
              className="inline-flex items-center rounded-xl border border-white/10 bg-white/[0.03] p-0.5"
            >
              {(["tr", "en"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onLangChange(code)}
                  aria-pressed={lang === code}
                  className={`rounded-lg px-2 py-1 font-mono text-[11px] font-bold uppercase transition ${
                    lang === code
                      ? "bg-crimson text-white shadow-sm shadow-crimson/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <span>ANK</span>
            <span className="text-white">{time}</span>
          </div>
        </div>
      </nav>
    </header>
  );
}
