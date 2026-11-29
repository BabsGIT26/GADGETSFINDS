"use client";

import { useEffect, useState } from "react";
import { pad, remaining } from "./countdown";

export function CyberMondayEnds() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const time = now == null ? null : remaining(now);
  const cells: [string, string][] = time
    ? [
        ["Days", pad(time.d)],
        ["Hrs", pad(time.h)],
        ["Min", pad(time.m)],
        ["Sec", pad(time.s)],
      ]
    : [
        ["Days", "--"],
        ["Hrs", "--"],
        ["Min", "--"],
        ["Sec", "--"],
      ];

  return (
    <div className="mb-6 flex flex-col items-center justify-center gap-3 rounded-2xl bg-red-700 px-4 py-4 text-white shadow-[0_10px_28px_rgba(185,28,28,0.35)] sm:flex-row sm:gap-6 sm:px-6 sm:py-5">
      <style>{`@keyframes deal-tick{0%{transform:scale(1.12)}100%{transform:scale(1)}}`}</style>
      <p className="text-lg font-extrabold uppercase tracking-[0.08em] sm:text-xl">Cyber Monday ends</p>
      <div className="flex gap-2" aria-label="Time left until Cyber Monday ends">
        {cells.map(([label, value]) => (
          <div key={label} className="w-14 rounded-lg bg-red-950/55 px-1 py-2 text-center sm:w-16 sm:py-2.5">
            <p
              key={label === "Sec" ? value : label}
              className="text-2xl font-extrabold tabular-nums leading-none sm:text-3xl"
              style={label === "Sec" && time ? { animation: "deal-tick 0.35s ease-out" } : undefined}
            >
              {value}
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-wide text-red-200">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
