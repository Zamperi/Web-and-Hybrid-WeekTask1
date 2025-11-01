export type Limits = { low: number; high: number };

export function parseAge(text: string): number | null {
  const t = text.trim();
  if (!/^\d+$/.test(t)) return null;
  return Number(t);
}

export function calcHrLimits(age: number): Limits {
  const max = 220 - age;
  return {
    low: Math.round(max * 0.65),
    high: Math.round(max * 0.85),
  };
}
