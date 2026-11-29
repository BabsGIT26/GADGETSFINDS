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
    <div className="mb-4">
      <div className="inline-flex max-w-full flex-col items-center justify-center gap-2 rounded-xl bg-red-700 px-3 py-2.5 text-white shadow-[0_6px_16px_rgba(185,28,28,0.28)] sm:flex-row sm:gap-3.5 sm:px-4 sm:py-3">
        <style>{`@keyframes deal-tick{0%{transform:scale(1.12)}100%{transform:scale(1)}}`}</style>
        <p className="text-xs font-extrabold tracking-wide sm:text-sm">Cyber Monday ends in</p>
        <div className="flex gap-1.5" aria-label="Time left until Cyber Monday ends">
          {cells.map(([label, value]) => (
            <div key={label} className="w-9 rounded-md bg-red-950/55 px-0.5 py-1.5 text-center sm:w-10 sm:py-2">
              <p
                key={label === "Sec" ? value : label}
                className="text-base font-extrabold tabular-nums leading-none sm:text-xl"
                style={label === "Sec" && time ? { animation: "deal-tick 0.35s ease-out" } : undefined}
              >
                {value}
              </p>
              <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wide text-red-200 sm:text-[10px]">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
