/** 11:59:59 p.m. Pacific Standard Time on Cyber Monday, November 30, 2026 (UTC-8). */
export const CYBER_MONDAY_END = Date.parse("2026-12-01T07:59:59Z");

export function pad(n: number) {
  return String(n).padStart(2, "0");
}

export function remaining(now: number) {
  const seconds = Math.max(0, Math.floor((CYBER_MONDAY_END - now) / 1000));
  return {
    d: Math.floor(seconds / 86400),
    h: Math.floor((seconds % 86400) / 3600),
    m: Math.floor((seconds % 3600) / 60),
    s: seconds % 60,
    done: seconds === 0,
  };
}
