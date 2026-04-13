export type Axis = "EI" | "SN" | "TF" | "JP";

export function computeMbti(scores: string[]): string {
  const count = (cs: string[]) => cs.reduce<Record<string, number>>((m, c) => ((m[c] = (m[c] || 0) + 1), m), {});
  const pick = (cs: string[], a: string, b: string) => {
    const c = count(cs);
    return (c[a] || 0) >= (c[b] || 0) ? a : b;
  };
  // scores are single chars like 'E','I','S','N','T','F','J','P' in any order
  const ei = scores.filter((s) => s === "E" || s === "I");
  const sn = scores.filter((s) => s === "S" || s === "N");
  const tf = scores.filter((s) => s === "T" || s === "F");
  const jp = scores.filter((s) => s === "J" || s === "P");
  return pick(ei, "E", "I") + pick(sn, "S", "N") + pick(tf, "T", "F") + pick(jp, "J", "P");
}
