"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Copy, ExternalLink } from "lucide-react";
import { PROFILE, isConfiguredUrl } from "@/config/profile";
import { BentoCard } from "./BentoCard";
import { TwitchIcon } from "./SocialIcons";

interface GamingWasdCardProps {
  onNotify: (message: string) => void;
}

const KEYS = ["W", "A", "S", "D"] as const;
type WasdKey = (typeof KEYS)[number];

export function GamingWasdCard({ onNotify }: GamingWasdCardProps) {
  const [pressed, setPressed] = useState<Record<WasdKey, boolean>>({
    W: false,
    A: false,
    S: false,
    D: false,
  });
  const [pressCount, setPressCount] = useState(0);

  const twitchAccount = PROFILE.socials.find((s) => s.id === "twitch");

  const triggerKey = useCallback((key: WasdKey) => {
    setPressed((prev) => ({ ...prev, [key]: true }));
    setPressCount((c) => c + 1);
    window.setTimeout(() => {
      setPressed((prev) => ({ ...prev, [key]: false }));
    }, 150);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const upper = e.key.toUpperCase() as WasdKey;
      if (KEYS.includes(upper) && !e.repeat) {
        triggerKey(upper);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [triggerKey]);

  const handleTwitchAction = async () => {
    if (!twitchAccount) return;
    if (isConfiguredUrl(twitchAccount.url)) {
      window.open(twitchAccount.url, "_blank", "noopener,noreferrer");
      return;
    }
    try {
      await navigator.clipboard.writeText(twitchAccount.username);
      onNotify(`Twitch kullanıcı adı "${twitchAccount.username}" kopyalandı!`);
    } catch {
      onNotify(`Twitch: ${twitchAccount.username}`);
    }
  };

  const renderKey = (k: WasdKey) => {
    const isDown = pressed[k];
    return (
      <motion.button
        key={k}
        type="button"
        onClick={() => triggerKey(k)}
        animate={{ y: isDown ? 3 : 0, scale: isDown ? 0.96 : 1 }}
        transition={{ type: "spring", stiffness: 550, damping: 24 }}
        aria-label={`${k} tuşu`}
        className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-sm font-bold transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 ${
          isDown
            ? "border-purple-400 bg-purple-500/25 text-white shadow-[0_0_18px_rgba(168,85,247,0.45)]"
            : "border-white/15 bg-[#181D29] text-slate-200 shadow-[0_4px_0_0_rgba(0,0,0,0.65)] hover:border-purple-400/50 hover:text-white"
        }`}
      >
        {k}
      </motion.button>
    );
  };

  return (
    <BentoCard
      delay={0.24}
      className="lg:col-span-4 flex flex-col justify-between"
    >
      <div className="flex h-full flex-col justify-between gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="font-mono text-xs uppercase tracking-[0.18em] text-purple-400">
              05 // OYUN & YAYIN
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              Oyun Modu
            </h2>
          </div>

          {twitchAccount && (
            <button
              type="button"
              onClick={handleTwitchAction}
              className="group inline-flex items-center gap-2 rounded-2xl border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-semibold text-purple-200 transition hover:border-purple-400/60 hover:bg-purple-500/20 hover:text-white"
              title="Twitch kullanıcı adını kopyala"
            >
              <TwitchIcon className="h-3.5 w-3.5 text-purple-400" />
              <span className="font-mono">{twitchAccount.username}</span>
              {isConfiguredUrl(twitchAccount.url) ? (
                <ExternalLink className="h-3 w-3 opacity-70" />
              ) : (
                <Copy className="h-3 w-3 opacity-70 group-hover:opacity-100" />
              )}
            </button>
          )}
        </div>

        {/* Interactive Mechanical WASD Playground */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0B0E14] py-5">
          <div className="flex flex-col items-center gap-2">
            <div>{renderKey("W")}</div>
            <div className="flex items-center gap-2">
              {renderKey("A")}
              {renderKey("S")}
              {renderKey("D")}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Klavyeden W-A-S-D bas veya tıkla.</span>
          <span className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-slate-200">
            {pressCount} TUŞ
          </span>
        </div>
      </div>
    </BentoCard>
  );
}
