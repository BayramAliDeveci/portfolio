"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Flame, Trophy, Zap } from "lucide-react";
import { PROFILE } from "@/config/profile";
import { BentoCard } from "./BentoCard";

type ReactState = "idle" | "sequence" | "go";
type ClickState = "idle" | "running" | "cooldown";
type GameKey = "reaction" | "clicks";

interface LeaderboardEntry {
  name: string;
  score: number;
}

interface VerstappenCardProps {
  onNotify: (message: string) => void;
}

const RPM_SEGS = 20;
const CLICK_DURATION = 5000;
const NAME_RE = /^[0-9A-Za-zÇĞİÖŞÜçğıöşü_.\- ]{2,16}$/;

export function VerstappenCard({ onNotify }: VerstappenCardProps) {
  const [drsOn, setDrsOn] = useState(false);
  const [rpmLevel, setRpmLevel] = useState<number | null>(null);

  // Reflex test state
  const [litPods, setLitPods] = useState(0);
  const [goState, setGoState] = useState(false);
  const [reactState, setReactState] = useState<ReactState>("idle");
  const [reactStatus, setReactStatus] = useState("5 kırmızı ışık sönünce tıkla!");
  const [bestReact, setBestReact] = useState<number | null>(null);
  const reactTimers = useRef<number[]>([]);
  const goTimeRef = useRef<number>(0);

  // Pit stop click test state
  const [clickState, setClickState] = useState<ClickState>("idle");
  const [clicks, setClicks] = useState(0);
  const [bestClicks, setBestClicks] = useState<number | null>(null);
  const [timeRatio, setTimeRatio] = useState(1);
  const [clickHint, setClickHint] = useState("Başlamak için tıkla");
  const [clickStatus, setClickStatus] = useState("5 saniyede kaç kez tıklayabilirsin?");
  const [bump, setBump] = useState(false);
  const clicksRef = useRef(0);
  const clickStartRef = useRef(0);
  const rafRef = useRef(0);

  // Leaderboard state
  const [pilot, setPilot] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [lbGame, setLbGame] = useState<GameKey>("reaction");
  const [rows, setRows] = useState<LeaderboardEntry[]>([]);
  const [remote, setRemote] = useState<boolean | null>(null);
  const pendingRef = useRef<Partial<Record<GameKey, number>>>({});
  const pilotRef = useRef("");

  useEffect(() => {
    pilotRef.current = pilot;
  }, [pilot]);

  const localBoard = (game: GameKey): LeaderboardEntry[] => {
    try {
      return JSON.parse(localStorage.getItem(`ba-lb-${game}`) || "[]") as LeaderboardEntry[];
    } catch {
      return [];
    }
  };

  const localSubmit = (game: GameKey, name: string, score: number): LeaderboardEntry[] => {
    const higher = game === "clicks";
    const list = localBoard(game);
    const ex = list.find((r) => r.name.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"));
    if (!ex) list.push({ name, score });
    else if (higher ? score > ex.score : score < ex.score) {
      ex.score = score;
      ex.name = name;
    }
    list.sort((a, b) => (higher ? b.score - a.score : a.score - b.score));
    const top = list.slice(0, 10);
    localStorage.setItem(`ba-lb-${game}`, JSON.stringify(top));
    return top;
  };

  const fetchBoard = useCallback(async (game: GameKey) => {
    try {
      const res = await fetch(`/api/leaderboard?game=${game}`, { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as LeaderboardEntry[];
      setRemote(true);
      setRows(data);
    } catch {
      setRemote(false);
      setRows(localBoard(game));
    }
  }, []);

  const submitScore = useCallback(
    async (game: GameKey, score: number, currentGame: GameKey) => {
      const activePilot = pilotRef.current;
      if (!activePilot) {
        const prev = pendingRef.current[game];
        const higher = game === "clicks";
        if (prev == null || (higher ? score > prev : score < prev)) {
          pendingRef.current[game] = score;
        }
        onNotify("Sıralamaya girmek için kullanıcı adını yaz!");
        return;
      }

      let updated: LeaderboardEntry[];
      try {
        const res = await fetch("/api/leaderboard", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ game, name: activePilot, score }),
        });
        if (!res.ok) throw new Error();
        updated = (await res.json()) as LeaderboardEntry[];
        setRemote(true);
      } catch {
        updated = localSubmit(game, activePilot, score);
        setRemote(false);
      }

      if (game === currentGame) setRows(updated);
      const rank = updated.findIndex(
        (x) => x.name.toLocaleLowerCase("tr") === activePilot.toLocaleLowerCase("tr")
      );
      if (rank >= 0) {
        onNotify(`Sıralamada ${rank + 1}. sıradasın, ${activePilot}!`);
      }
    },
    [onNotify]
  );

  useEffect(() => {
    const savedPilot = localStorage.getItem("ba-pilot") || "";
    const savedReact = Number(localStorage.getItem("ba-best-reaction")) || null;
    const savedClicks = Number(localStorage.getItem("ba-best-clicks")) || null;
    if (savedPilot) setPilot(savedPilot);
    if (savedReact) setBestReact(savedReact);
    if (savedClicks) setBestClicks(savedClicks);
  }, []);

  useEffect(() => {
    fetchBoard(lbGame);
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") fetchBoard(lbGame);
    }, 15000);
    return () => window.clearInterval(id);
  }, [fetchBoard, lbGame]);

  const clearReactTimers = () => {
    reactTimers.current.forEach((id) => window.clearTimeout(id));
    reactTimers.current = [];
  };

  useEffect(
    () => () => {
      clearReactTimers();
      cancelAnimationFrame(rafRef.current);
    },
    []
  );

  const handleReactClick = () => {
    if (reactState === "idle") {
      clearReactTimers();
      setLitPods(0);
      setGoState(false);
      setReactState("sequence");
      setReactStatus("Işıklar yanıyor, erken basma!");

      for (let i = 1; i <= 5; i++) {
        reactTimers.current.push(
          window.setTimeout(() => {
            setLitPods(i);
            setRpmLevel(4 * i);
          }, i * 420)
        );
      }

      const delay = 5 * 420 + 650 + Math.floor(Math.random() * 1400);
      reactTimers.current.push(
        window.setTimeout(() => {
          setLitPods(0);
          setGoState(true);
          setReactState("go");
          goTimeRef.current = performance.now();
          setReactStatus("IŞIKLAR SÖNDÜ! ŞİMDİ BAS!");
        }, delay)
      );
    } else if (reactState === "sequence") {
      clearReactTimers();
      setLitPods(0);
      setGoState(false);
      setRpmLevel(null);
      setReactState("idle");
      setReactStatus("ERKEN ÇIKIŞ! Ceza aldın.");
    } else {
      const ms = Math.round(performance.now() - goTimeRef.current);
      setReactState("idle");
      setGoState(false);
      setRpmLevel(null);
      if (ms < 80) {
        setReactStatus("Şüpheli hızlı — geçersiz.");
        return;
      }
      if (ms > 3000) {
        setReactStatus(`${ms} ms — çok geç kaldın!`);
        return;
      }
      if (!bestReact || ms < bestReact) {
        setBestReact(ms);
        localStorage.setItem("ba-best-reaction", String(ms));
      }
      const grade =
        ms < 220
          ? "VERSTAPPEN REFLEKSİ!"
          : ms < 300
          ? "POLE POZİSYONU!"
          : ms < 400
          ? "İYİ ÇIKIŞ!"
          : "BİR TUR DAHA!";
      setReactStatus(`${ms} ms — ${grade}`);
      submitScore("reaction", ms, lbGame);
    }
  };

  const finishClicks = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    setClickState("cooldown");
    const total = clicksRef.current;
    setClickHint(`${(total / 5).toFixed(1)} tık/sn`);
    const grade =
      total >= 50
        ? "PİT EKİBİ REKORU!"
        : total >= 35
        ? "1.9 SN'LİK PİT STOP!"
        : total >= 25
        ? "HIZLI EKİP!"
        : "ISINMA TURU.";
    setClickStatus(`${total} tık — ${grade}`);
    if (total > 0) {
      setBestClicks((prev) => {
        const next = !prev || total > prev ? total : prev;
        localStorage.setItem("ba-best-clicks", String(next));
        return next;
      });
      if (total <= 120) submitScore("clicks", total, lbGame);
    }
    window.setTimeout(() => {
      setClickState("idle");
      setRpmLevel(null);
      setClickHint("Tekrar için tıkla");
    }, 1200);
  }, [lbGame, submitScore]);

  const tickClicks = useCallback(() => {
    const elapsed = performance.now() - clickStartRef.current;
    const left = Math.max(0, CLICK_DURATION - elapsed);
    setTimeRatio(left / CLICK_DURATION);
    setClickHint(`${(left / 1000).toFixed(1)} sn`);
    if (left <= 0) {
      finishClicks();
      return;
    }
    rafRef.current = requestAnimationFrame(tickClicks);
  }, [finishClicks]);

  const handlePadPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (clickState === "cooldown") return;
    if (clickState === "idle") {
      setClickState("running");
      clicksRef.current = 0;
      clickStartRef.current = performance.now();
      setClickStatus("Tıkla tıkla tıkla!");
      rafRef.current = requestAnimationFrame(tickClicks);
    }
    clicksRef.current += 1;
    setClicks(clicksRef.current);
    setRpmLevel(Math.min(RPM_SEGS, Math.round(clicksRef.current / 2)));
    setBump(true);
    window.setTimeout(() => setBump(false), 60);
  };

  const handleSaveName = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = nameInput.trim().replace(/\s+/g, " ");
    if (!NAME_RE.test(cleaned)) {
      onNotify("Kullanıcı adı 2-16 karakter olmalı (harf, rakam, _ . -).");
      return;
    }
    setPilot(cleaned);
    pilotRef.current = cleaned;
    localStorage.setItem("ba-pilot", cleaned);
    onNotify(`Hoş geldin pilot ${cleaned}!`);
    (["reaction", "clicks"] as GameKey[]).forEach((g) => {
      const s = pendingRef.current[g];
      if (s != null) {
        delete pendingRef.current[g];
        submitScore(g, s, lbGame);
      }
    });
    fetchBoard(lbGame);
  };

  const activeBars = rpmLevel ?? (drsOn ? RPM_SEGS : 13);

  return (
    <BentoCard
      id="dunyam"
      delay={0.22}
      className={`carbon-pattern ${drsOn ? "drs-active-card" : ""}`}
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-crimson via-solar to-amber-400"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-5 -top-4 select-none font-display text-[9rem] font-bold leading-none tracking-tighter transition-colors duration-300 ${
          drsOn ? "text-crimson/20" : "text-white/[0.035]"
        }`}
      >
        {PROFILE.goat.number}
      </div>

      <div className="relative flex flex-col gap-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.18em] text-solar">
              <Flame className="h-3.5 w-3.5 text-crimson" />
              <span>03 // ETKİLEŞİMLİ PİT ALANI</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Refleks Arenası
              </h2>
              <span className="rounded-lg border border-crimson/40 bg-crimson/15 px-2 py-0.5 font-mono text-xs font-bold text-crimson">
                #1
              </span>
              <span className="rounded-lg border border-solar/40 bg-solar/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                Max Verstappen Edition
              </span>
            </div>
            <p className="text-sm text-slate-300">
              Hız, istikrar ve saf yarış zekâsı. Kendi rekorunu zorla, canlı sıralamaya gir.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setDrsOn((prev) => !prev)}
            aria-pressed={drsOn}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-2xl border px-3.5 py-2 font-mono text-xs font-semibold tracking-wider transition ${
              drsOn
                ? "border-crimson bg-crimson text-white shadow-lg shadow-crimson/40"
                : "border-crimson/40 bg-crimson/10 text-crimson hover:bg-crimson/20"
            }`}
          >
            <Zap className="h-3.5 w-3.5" />
            <span>{drsOn ? "DRS AÇIK" : "DRS KAPALI"}</span>
          </button>
        </div>

        {/* 3-panel F1 Pitwall grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-[1.15fr_1fr_1.05fr]">
          {/* Panel 1: Reflex Test */}
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B0E14]/90 p-4">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <span>Start Refleks Testi</span>
              <span className="text-[#D9FF00]">
                EN İYİ: {bestReact !== null ? `${bestReact} MS` : "—"}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, idx) => {
                const isLit = idx < litPods;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center gap-1.5 rounded-xl border border-white/10 bg-[#151924] py-2.5"
                  >
                    {[0, 1].map((bulb) => (
                      <span
                        key={bulb}
                        className={`h-4 w-4 rounded-full border transition-all duration-75 ${
                          goState
                            ? "border-[#F3FF9C] bg-[#D9FF00] shadow-[0_0_16px_#D9FF00]"
                            : isLit
                            ? "border-[#FF7A8D] bg-crimson shadow-[0_0_16px_#FF2442]"
                            : "border-[#3C1C26] bg-[#23141A]"
                        }`}
                      />
                    ))}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleReactClick}
              className={`w-full rounded-xl border px-4 py-2.5 font-mono text-xs font-bold uppercase transition ${
                reactState === "go"
                  ? "border-[#D9FF00] bg-[#D9FF00] text-[#0A0C10] shadow-[0_0_20px_rgba(217,255,0,0.45)]"
                  : reactState === "sequence"
                  ? "border-solar bg-[#181D29] text-solar"
                  : "border-white bg-white text-[#0A0C10] hover:border-crimson hover:bg-crimson hover:text-white"
              }`}
            >
              {reactState === "idle"
                ? "IŞIKLARI BAŞLAT"
                : reactState === "sequence"
                ? "BEKLE..."
                : "BAS! GO!"}
            </button>

            <div className="min-h-[18px] font-mono text-xs text-slate-300">
              {reactStatus}
            </div>
          </div>

          {/* Panel 2: Pit Stop 5s Click Test */}
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B0E14]/90 p-4">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <span>Pit Stop Hız Testi · 5 sn</span>
              <span className="text-[#D9FF00]">
                EN İYİ: {bestClicks !== null ? bestClicks : "—"}
              </span>
            </div>

            <button
              type="button"
              onPointerDown={handlePadPointerDown}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") e.preventDefault();
              }}
              aria-label="Hızlı tıklama alanı"
              className={`flex min-h-[132px] flex-1 select-none flex-col items-center justify-center gap-1 rounded-xl border transition ${
                clickState === "running"
                  ? "border-solid border-solar bg-solar/15"
                  : clickState === "cooldown"
                  ? "cursor-wait border-dashed border-solar/40 bg-[#10141C] opacity-75"
                  : "border-dashed border-solar/50 bg-[#10141C] hover:border-solar"
              } ${bump ? "scale-[0.97]" : ""}`}
            >
              <span className="font-display text-4xl font-bold leading-none text-white">
                {clicks}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                {clickHint}
              </span>
            </button>

            <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-solar to-crimson"
                style={{ transform: `scaleX(${timeRatio})` }}
              />
            </div>

            <div className="min-h-[18px] font-mono text-xs text-slate-300">
              {clickStatus}
            </div>
          </div>

          {/* Panel 3: Leaderboard */}
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#0B0E14]/90 p-4 md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Trophy className="h-3.5 w-3.5 text-amber-400" />
                <span>Sıralama</span>
              </span>
              <span className="text-[10.5px] text-slate-500">
                {remote === null
                  ? "yükleniyor…"
                  : remote
                  ? "● canlı · herkes"
                  : "○ yerel · bu cihaz"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5" role="tablist">
              {(["reaction", "clicks"] as GameKey[]).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setLbGame(g)}
                  className={`rounded-xl border px-2 py-1.5 font-mono text-[11px] font-semibold uppercase transition ${
                    lbGame === g
                      ? "border-crimson bg-crimson text-white"
                      : "border-white/10 bg-white/[0.03] text-slate-300 hover:text-white"
                  }`}
                >
                  {g === "reaction" ? "Refleks" : "Pit Stop"}
                </button>
              ))}
            </div>

            {pilot ? (
              <div className="flex items-center justify-between font-mono text-xs text-slate-300">
                <span>
                  Pilot: <strong className="text-[#D9FF00]">{pilot}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setNameInput(pilot);
                    setPilot("");
                    pilotRef.current = "";
                    localStorage.removeItem("ba-pilot");
                  }}
                  className="text-[11px] text-slate-400 underline hover:text-white"
                >
                  değiştir
                </button>
              </div>
            ) : (
              <form onSubmit={handleSaveName} className="flex gap-1.5" autoComplete="off">
                <input
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  maxLength={16}
                  placeholder="Kullanıcı adın (2-16)"
                  aria-label="Kullanıcı adı"
                  className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#0D1017] px-2.5 py-1.5 font-mono text-xs text-white outline-none focus:border-crimson"
                />
                <button
                  type="submit"
                  className="rounded-xl border border-crimson/45 bg-crimson/15 px-3 py-1.5 font-mono text-[11px] font-bold text-white transition hover:bg-crimson"
                >
                  KAYDET
                </button>
              </form>
            )}

            <ol className="flex max-h-[220px] flex-col gap-1 overflow-y-auto">
              {rows.length === 0 ? (
                <li className="px-1 py-2.5 font-mono text-xs text-slate-400">
                  Henüz kimse yok — ilk sen ol!
                </li>
              ) : (
                rows.map((r, i) => {
                  const isMe =
                    !!pilot &&
                    r.name.toLocaleLowerCase("tr") === pilot.toLocaleLowerCase("tr");
                  const rankColor =
                    i === 0
                      ? "text-amber-400"
                      : i === 1
                      ? "text-slate-300"
                      : i === 2
                      ? "text-amber-600"
                      : "text-slate-500";
                  return (
                    <li
                      key={`${r.name}-${i}`}
                      className={`grid grid-cols-[24px_1fr_auto] items-center gap-2 rounded-lg border px-2 py-1.5 font-mono text-xs ${
                        isMe
                          ? "border-[#D9FF00]/40 bg-[#D9FF00]/5"
                          : "border-transparent bg-white/[0.025]"
                      }`}
                    >
                      <span className={`font-bold ${rankColor}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-slate-100">{r.name}</span>
                      <span className="font-bold text-[#D9FF00]">
                        {lbGame === "reaction"
                          ? `${r.score} ms`
                          : `${r.score} tık · ${(r.score / 5).toFixed(1)}/sn`}
                      </span>
                    </li>
                  );
                })
              )}
            </ol>
          </div>
        </div>

        {/* Telemetry RPM Bar */}
        <div className="space-y-2.5 rounded-2xl border border-white/10 bg-[#0B0E14]/90 px-4 py-3.5">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className={drsOn ? "text-[#D9FF00]" : "text-slate-400"}>
              {drsOn ? '"SIMPLY LOVELY." // TAM GAZ DEVAM' : "TELEMETRİ // VİTES 8"}
            </span>
            <span className={`text-sm font-bold ${drsOn ? "text-crimson" : "text-white"}`}>
              {drsOn ? PROFILE.goat.drsSpeed : PROFILE.goat.idleSpeed} KM/H
            </span>
          </div>

          <div
            className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1.5"
            aria-hidden="true"
          >
            {Array.from({ length: RPM_SEGS }).map((_, index) => {
              const lit = index < activeBars;
              const color = !lit
                ? "bg-white/15"
                : index >= 15
                ? "bg-crimson shadow-[0_0_10px_rgba(255,36,66,0.65)]"
                : index >= 9
                ? "bg-solar"
                : "bg-emerald-400";
              return <div key={index} className={`h-2 rounded-sm ${color}`} />;
            })}
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
