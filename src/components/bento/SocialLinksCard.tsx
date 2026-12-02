"use client";

import React from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { PROFILE, SocialAccount } from "@/config/profile";
import { GitHubIcon, InstagramIcon, LinkedInIcon, TwitchIcon } from "./SocialIcons";

interface SocialLinksCardProps {
  onNotify: (message: string) => void;
}

export function SocialLinksCard({ onNotify }: SocialLinksCardProps) {
  const getSocialStyle = (id: SocialAccount["id"]) => {
    switch (id) {
      case "github":
        return {
          icon: <GitHubIcon className="h-5 w-5" />,
          badge: "text-slate-100 bg-white/10 border-white/20",
          hover: "hover:border-white/35",
        };
      case "linkedin":
        return {
          icon: <LinkedInIcon className="h-5 w-5" />,
          badge: "text-sky-400 bg-sky-500/10 border-sky-500/25",
          hover: "hover:border-sky-500/50",
        };
      case "instagram":
        return {
          icon: <InstagramIcon className="h-5 w-5" />,
          badge: "text-rose-400 bg-rose-500/10 border-rose-500/25",
          hover: "hover:border-rose-500/50",
        };
      case "twitch":
        return {
          icon: <TwitchIcon className="h-5 w-5" />,
          badge: "text-purple-400 bg-purple-500/10 border-purple-500/25",
          hover: "hover:border-purple-500/50",
        };
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.emailAddress);
    } catch {}
    onNotify(`${PROFILE.emailAddress} panoya kopyalandı!`);
  };

  return (
    <section id="sosyal" className="flex scroll-mt-24 flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-4 px-1">
        <div className="space-y-1">
          <div className="font-mono text-xs uppercase tracking-[0.18em] text-crimson">
            04 // SOSYAL MEDYA
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            Beni Buralarda Bul
          </h2>
          <p className="text-sm text-slate-400">
            Hesaplarıma tıklayarak doğrudan profilime gidebilirsin.
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#12161F] py-2 pl-3.5 pr-2.5">
          <a
            href={`mailto:${PROFILE.emailAddress}`}
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-200 hover:text-white"
          >
            <Mail className="h-3.5 w-3.5 shrink-0 text-crimson" />
            <span>{PROFILE.emailAddress}</span>
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="rounded-xl border border-crimson/40 bg-crimson/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-white transition hover:bg-crimson"
          >
            Kopyala
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PROFILE.socials.map((account) => {
          const style = getSocialStyle(account.id);
          return (
            <a
              key={account.id}
              href={account.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`bento-card group flex flex-col justify-between gap-4 rounded-3xl p-5 text-left transition hover:-translate-y-1 ${style.hover}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${style.badge}`}
                >
                  {style.icon}
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 transition group-hover:border-white/25 group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
              <div>
                <div className="text-[11px] font-medium text-slate-400">
                  {account.platform}
                </div>
                <div className="truncate font-mono text-sm font-semibold text-white">
                  {account.username}
                </div>
                <div className="text-[11px] text-slate-500">
                  {account.description}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
