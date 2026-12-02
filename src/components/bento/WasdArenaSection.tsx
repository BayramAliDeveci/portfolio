"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE, isConfiguredUrl } from "@/config/profile";

interface WasdArenaSectionProps {
  onNotify: (message: string) => void;
}

const COLS = 20;
const ROWS = 7;
const DIRS = ["W", "A", "S", "D"] as const;
type Dir = (typeof DIRS)[number];

export function WasdArenaSection({ onNotify }: WasdArenaSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef({ x: 4, y: 3 });
  const trailRef = useRef<Array<{ x: number; y: number }>>([]);
  const targetRef = useRef({ x: 14, y: 3 });
  const scoreRef = useRef(0);

  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [activeKey, setActiveKey] = useState<Dir | null>(null);

  const twitchAccount = PROFILE.socials.find((s) => s.id === "twitch");

  const drawArena = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const cw = canvas.width / COLS;
    const ch = canvas.height / ROWS;

    ctx.fillStyle = "#070709";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= COLS; x++) {
      ctx.beginPath();
      ctx.moveTo(x * cw, 0);
      ctx.lineTo(x * cw, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= ROWS; y++) {
      ctx.beginPath();
      ctx.moveTo(0, y * ch);
      ctx.lineTo(canvas.width, y * ch);
      ctx.stroke();
    }

    trailRef.current.forEach((pt, idx) => {
      const alpha = ((idx + 1) / (trailRef.current.length + 1)) * 0.35;
      ctx.fillStyle = `rgba(169, 112, 255, ${alpha})`;
      ctx.fillRect(pt.x * cw + 5, pt.y * ch + 5, cw - 10, ch - 10);
    });

    const t = targetRef.current;
    ctx.shadowColor = "#D9FF00";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#D9FF00";
    ctx.beginPath();
    ctx.arc(t.x * cw + cw / 2, t.y * ch + ch / 2, Math.min(cw, ch) * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    const p = playerRef.current;
    ctx.shadowColor = "#FF1E38";
    ctx.shadowBlur = 14;
    ctx.fillStyle = "#FF1E38";
    ctx.fillRect(p.x * cw + 3, p.y * ch + 3, cw - 6, ch - 6);
    ctx.shadowBlur = 0;
  }, []);

  const move = useCallback(
    (dir: Dir) => {
      trailRef.current.push({ ...playerRef.current });
      if (trailRef.current.length > 5) trailRef.current.shift();

      if (dir === "W") playerRef.current.y = (playerRef.current.y - 1 + ROWS) % ROWS;
      if (dir === "S") playerRef.current.y = (playerRef.current.y + 1) % ROWS;
      if (dir === "A") playerRef.current.x = (playerRef.current.x - 1 + COLS) % COLS;
      if (dir === "D") playerRef.current.x = (playerRef.current.x + 1) % COLS;

      if (
        playerRef.current.x === targetRef.current.x &&
        playerRef.current.y === targetRef.current.y
      ) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        setBest((b) => Math.max(b, scoreRef.current));
        let nx: number;
        let ny: number;
        do {
          nx = Math.floor(Math.random() * COLS);
          ny = Math.floor(Math.random() * ROWS);
        } while (nx === playerRef.current.x && ny === playerRef.current.y);
        targetRef.current = { x: nx, y: ny };
      }

      setActiveKey(dir);
      window.setTimeout(() => setActiveKey(null), 120);
      drawArena();
    },
    [drawArena]
  );

  useEffect(() => {
    drawArena();
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const k = e.key.toUpperCase() as Dir;
      if (DIRS.includes(k)) {
        move(k);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawArena, move]);

  const handleTwitchClick = async () => {
    if (!twitchAccount) return;
    if (isConfiguredUrl(twitchAccount.url)) {
      window.open(twitchAccount.url, "_blank", "noopener,noreferrer");
      return;
    }
    try {
      await navigator.clipboard.writeText(twitchAccount.username);
    } catch {}
    onNotify(`Twitch kullanıcı adı "${twitchAccount.username}" kopyalandı.`);
  };

  return (
    <div className="flex flex-col justify-between gap-4 bg-[#101013] p-6 sm:p-7 lg:col-span-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A970FF]">
            OYUN &amp; YAYIN
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F0] sm:text-3xl">
            W-A-S-D Mini Arena
          </h2>
        </div>

        {twitchAccount && (
          <button
            type="button"
            onClick={handleTwitchClick}
            className="inline-flex items-center gap-2 rounded-md border border-[#A970FF]/45 bg-[#A970FF]/12 px-3 py-1.5 font-mono text-xs font-semibold text-[#E9D8FF] transition hover:bg-[#A970FF]/25 hover:text-white"
          >
            <span>▶</span>
            <span>twitch / {twitchAccount.username}</span>
          </button>
        )}
      </div>

      <div className="overflow-hidden rounded-xl border border-[#232329] bg-[#070709]">
        <div className="flex items-center justify-between border-b border-[#232329] bg-[#0D0D11] px-3 py-2 font-mono text-[11px] text-[#9A9AA6]">
          <span>HEDEFİ YAKALA (W A S D)</span>
          <span>
            SKOR: <strong className="text-[#D9FF00]">{score}</strong> | REKOR:{" "}
            <strong className="text-[#FF1E38]">{best}</strong>
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={520}
          height={172}
          className="block h-[172px] w-full cursor-crosshair"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-1.5">
          {DIRS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => move(d)}
              className={`h-9 w-9 rounded-md border font-mono text-xs font-bold transition ${
                activeKey === d
                  ? "translate-y-0.5 border-[#D6BCFF] bg-[#A970FF] text-white shadow-[0_0_12px_rgba(169,112,255,0.55)]"
                  : "border-[#34343E] bg-[#16161C] text-[#F5F5F0] shadow-[0_3px_0_#050507] hover:border-[#A970FF]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11.5px] text-[#9A9AA6]">
          Klavyeden W-A-S-D ile sür veya tuşlara bas.
        </span>
      </div>
    </div>
  );
}
