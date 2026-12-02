"use client";

import React, { useEffect, useRef, useState } from "react";
import { Zap } from "lucide-react";
import { PROFILE } from "@/config/profile";

type ReactState = "idle" | "sequence" | "go";

export function F1PitwallSection() {
  const [drsOn, setDrsOn] = useState(false);
  const [litPods, setLitPods] = useState(0);
  const [goState, setGoState] = useState(false);
  const [reactState, setReactState] = useState<ReactState>("idle");
  const [statusText, setStatusText] = useState("5 kırmızı ışık sönünce tıkla!");
  const [bestMs, setBestMs] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);
  const goTimeRef = useRef<number>(0);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleReactClick = () => {
    if (reactState === "idle") {
      clearTimers();
      setLitPods(0);
      setGoState(false);
      setReactState("sequence");
      setStatusText("Işıklar yanıyor, erken basma!");

      for (let i = 1; i <= 5; i++) {
        timersRef.current.push(
          window.setTimeout(() => setLitPods(i), i * 420)
        );
      }

      const randomDelay = 5 * 420 + 650 + Math.floor(Math.random() * 1400);
      timersRef.current.push(
        window.setTimeout(() => {
          setLitPods(0);
          setGoState(true);
          setReactState("go");
          goTimeRef.current = performance.now();
          setStatusText("IŞIKLAR SÖNDÜ! ŞİMDİ BAS!");
        }, randomDelay)
      );
    } else if (reactState === "sequence") {
      clearTimers();
      setLitPods(0);
      setGoState(false);
      setReactState("idle");
      setStatusText("ERKEN ÇIKIŞ! (+5 SN CEZA)");
    } else {
      const ms = Math.round(performance.now() - goTimeRef.current);
      setReactState("idle");
      setGoState(false);
      setBestMs((prev) => (prev === null || ms < prev ? ms : prev));
      const grade =
        ms < 240
          ? "VERSTAPPEN REFLEKSİ!"
          : ms < 340
          ? "POLE POZİSYONU!"
          : "İYİ ÇIKIŞ!";
      setStatusText(`${ms} ms — ${grade}`);
    }
  };

  const litBars = drsOn ? 14 : 9;

  return (
    <div
      className={`carbon-pitwall relative bg-[#0D0D11] p-6 sm:p-7 transition-shadow duration-300 lg:col-span-6 lg:border-r lg:border-[#232329] ${
        drsOn
          ? "shadow-[inset_0_0_0_1px_#FF1E38,inset_0_0_42px_rgba(255,30,56,0.14)]"
          : ""
      }`}
    >
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF1E38]">
            THE GOAT • FORMULA 1
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#F5F5F0] sm:text-3xl">
            {PROFILE.goat.name}{" "}
            <span className="text-[#FF1E38]">#1</span>
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setDrsOn((prev) => !prev)}
          aria-pressed={drsOn}
          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 font-mono text-[11.5px] font-bold tracking-wider transition ${
            drsOn
              ? "border-[#FF1E38] bg-[#FF1E38] text-white shadow-[0_0_22px_rgba(255,30,56,0.5)]"
              : "border-[#FF1E38]/55 bg-[#FF1E38]/10 text-[#FF1E38] hover:bg-[#FF1E38]/20"
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          <span>{drsOn ? "DRS AÇIK" : "DRS KAPALI"}</span>
        </button>
      </div>

      {/* 5-Red-Lights F1 Reaction Gantry */}
      <div className="mb-3.5 rounded-xl border border-[#232329] bg-[#08080A] p-4">
        <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#9A9AA6]">
          <span>F1 START REFLEKS TESTİ</span>
          <span className="text-[#D9FF00]">
            EN İYİ: {bestMs !== null ? `${bestMs} MS` : "—"}
          </span>
        </div>

        <div className="mb-3.5 grid grid-cols-5 gap-2.5" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, idx) => {
            const isLit = idx < litPods;
            return (
              <div
                key={idx}
                className="flex flex-col items-center gap-1.5 rounded-lg border border-[#26262E] bg-[#141418] py-2.5"
              >
                {[0, 1].map((bulb) => (
                  <span
                    key={bulb}
                    className={`h-4 w-4 rounded-full border transition-all duration-75 ${
                      goState
                        ? "border-[#F3FF9C] bg-[#D9FF00] shadow-[0_0_16px_#D9FF00]"
                        : isLit
                        ? "border-[#FF6B7C] bg-[#FF1E38] shadow-[0_0_16px_#FF1E38]"
                        : "border-[#3A1D23] bg-[#231417]"
                    }`}
                  />
                ))}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReactClick}
            className={`rounded-md border px-4 py-2 font-mono text-xs font-bold uppercase transition ${
              reactState === "go"
                ? "border-[#D9FF00] bg-[#D9FF00] text-[#08080A] shadow-[0_0_20px_rgba(217,255,0,0.45)]"
                : reactState === "sequence"
                ? "border-[#FF7A00] bg-[#1C1C22] text-[#FF7A00]"
                : "border-[#F5F5F0] bg-[#F5F5F0] text-[#08080A] hover:border-[#FF1E38] hover:bg-[#FF1E38] hover:text-white"
            }`}
          >
            {reactState === "idle"
              ? "IŞIKLARI BAŞLAT"
              : reactState === "sequence"
              ? "BEKLE..."
              : "BAS! GO!"}
          </button>

          <span className="font-mono text-xs text-[#D4D4DE]">{statusText}</span>
        </div>
      </div>

      {/* Telemetry RPM Strip */}
      <div className="rounded-xl border border-[#232329] bg-[#08080A] px-3.5 py-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[11.5px]">
          <span className={drsOn ? "text-[#D9FF00]" : "text-[#9A9AA6]"}>
            {drsOn ? '"SIMPLY LOVELY." // TAM GAZ' : "TELEMETRİ // VİTES 8"}
          </span>
          <span
            className={`font-bold ${
              drsOn ? "text-[#FF1E38]" : "text-[#F5F5F0]"
            }`}
          >
            {drsOn ? PROFILE.goat.drsSpeed : PROFILE.goat.idleSpeed} KM/H
          </span>
        </div>

        <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1" aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => {
            const on = i < litBars;
            const cls = !on
              ? "bg-[#1D1D24]"
              : i >= 10
              ? "bg-[#FF1E38] shadow-[0_0_10px_rgba(255,30,56,0.7)]"
              : i >= 6
              ? "bg-[#FF7A00]"
              : "bg-emerald-500";
            return <div key={i} className={`h-2 rounded-sm transition-all ${cls}`} />;
          })}
        </div>
      </div>
    </div>
  );
}
