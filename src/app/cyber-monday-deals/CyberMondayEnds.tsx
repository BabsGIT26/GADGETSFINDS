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
  const clock = time ? `${time.d}d ${pad(time.h)}h ${pad(time.m)}m ${pad(time.s)}s` : "--";
  const label = time
    ? `Time left until Cyber Monday ends: ${time.d} days ${time.h} hours ${time.m} minutes ${time.s} seconds`
    : "Time left until Cyber Monday ends";

  return (
    <div className="mb-4 inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-0.5 rounded-lg bg-red-700 px-3.5 py-2 text-white shadow-sm sm:px-4 sm:py-2.5">
      <p className="text-xs font-extrabold sm:text-sm">Cyber Monday ends in</p>
      <p className="text-xs font-extrabold tabular-nums sm:text-sm" aria-label={label}>
        {clock}
      </p>
    </div>
  );
}
