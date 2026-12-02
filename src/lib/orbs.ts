// Gramática de orbes: gradientes difusos nas cores do guia Vila 11.
// Fixo: no máximo 3 orbes, só cores da paleta, todos na metade direita.
// Varia por semente: posição, tamanho, intensidade e fase do movimento.
// Varia por rank: quais cores entram. A mesma semente gera sempre a mesma composição.

export interface OrbSpec {
  /** Centro, como fração da largura/altura do contêiner. */
  x: number;
  y: number;
  /** Raio, como fração da largura do contêiner. */
  r: number;
  /** Cor "R,G,B". */
  c: string;
  /** Opacidade no centro. */
  a: number;
  /** Deriva: duração (s), atraso (s), deslocamento (px). */
  dd: number;
  dl: number;
  dx: number;
  dy: number;
  /** Respiração: duração (s) e atraso (s). */
  bd: number;
  bl: number;
}

type Range = [number, number];
interface OrbFamily {
  c: string;
  x: Range;
  y: Range;
  r: Range;
  a: Range;
}

const GOLD: OrbFamily = { c: "207,165,103", x: [0.7, 0.92], y: [0.15, 0.5], r: [0.24, 0.3], a: [0.45, 0.55] };
const INDIGO: OrbFamily = { c: "47,51,84", x: [0.58, 0.82], y: [0.5, 0.85], r: [0.18, 0.24], a: [0.85, 0.95] };
const LILAS: OrbFamily = { c: "139,115,164", x: [0.58, 0.82], y: [0.48, 0.82], r: [0.17, 0.23], a: [0.58, 0.68] };
const AZUL: OrbFamily = { c: "100,137,149", x: [0.76, 0.96], y: [0.62, 0.92], r: [0.12, 0.18], a: [0.6, 0.7] };

export type OrbSet = "gold" | "gold-indigo" | "cool";

const SETS: Record<OrbSet, OrbFamily[]> = {
  gold: [GOLD],
  "gold-indigo": [GOLD, INDIGO],
  cool: [GOLD, LILAS, AZUL],
};

// Recruta: dourado. Aventureiro e Guardião: dourado + índigo. Veterano: família fria.
export function orbSetForLevel(level: number): OrbSet {
  if (level <= 5) return "gold";
  if (level <= 15) return "gold-indigo";
  return "cool";
}

// PRNG determinístico (mulberry32).
function mulberry32(seed: number) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const between = (rand: () => number, [lo, hi]: Range) => lo + (hi - lo) * rand();
const round = (n: number, d = 3) => Number(n.toFixed(d));

export function buildOrbs(set: OrbSet, seed: number): OrbSpec[] {
  const rand = mulberry32(seed * 7919 + SETS[set].length * 104729);
  return SETS[set].map((f) => {
    const sign = () => (rand() < 0.5 ? -1 : 1);
    return {
      x: round(between(rand, f.x)),
      y: round(between(rand, f.y)),
      r: round(between(rand, f.r)),
      c: f.c,
      a: round(between(rand, f.a), 2),
      dd: Math.round(between(rand, [51, 72])),
      dl: -Math.round(rand() * 60),
      dx: Math.round(sign() * between(rand, [32, 46])),
      dy: Math.round(sign() * between(rand, [30, 42])),
      bd: Math.round(between(rand, [17, 25])),
      bl: -Math.round(rand() * 25),
    };
  });
}

// Composição do login: a da capa da Vila 11 (posições e intensidades medidas).
export const LOGIN_ORBS: OrbSpec[] = [
  { x: 0.895, y: 0.27, r: 0.26, c: GOLD.c, a: 0.53, dd: 58, dl: -12, dx: -39, dy: 30, bd: 20, bl: -5 },
  { x: 0.614, y: 0.63, r: 0.2, c: INDIGO.c, a: 0.95, dd: 72, dl: -31, dx: 46, dy: -35, bd: 25, bl: -17 },
  { x: 0.862, y: 0.81, r: 0.15, c: "164,73,65", a: 0.82, dd: 51, dl: -44, dx: -32, dy: -41, bd: 17, bl: -9 },
];
