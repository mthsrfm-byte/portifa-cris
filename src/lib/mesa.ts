/**
 * Geometria da mesa sinuosa (vista de cima).
 * O mesmo traçado gera o SVG da toalha e as posições de pessoas, objetos e cases,
 * em coordenadas do viewBox (largura W). O HTML posiciona tudo em % desse viewBox.
 */
export const W = 1366;
export const H = 3560;
export const LARGURA = 270; // largura da mesa

type P = [number, number];
// Pontas das curvas (x, y). Entre duas pontas o trecho é um "S" com tangentes verticais.
const PONTOS: P[] = [
  [470, 230],
  [960, 1050],
  [405, 1870],
  [965, 2690],
  [640, 3380],
];
const TOALHAS = ['xadrez-vermelho', 'gema', 'xadrez-azul', 'tomate'];
const INICIO: P = PONTOS[0];
export const TRECHOS: { c1: P; c2: P; fim: P; toalha: string }[] = PONTOS.slice(1).map((fim, i) => {
  const ini = PONTOS[i];
  const k = (fim[1] - ini[1]) * 0.5;
  return { c1: [ini[0], ini[1] + k], c2: [fim[0], fim[1] - k], fim, toalha: TOALHAS[i] };
});

const cubic = (p0: P, c1: P, c2: P, p1: P, t: number): P => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * p1[0],
    u * u * u * p0[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * p1[1],
  ];
};

// Tabela de comprimento de arco
const AMOSTRAS: P[] = [];
const segs = TRECHOS.map((s, i) => ({ ...s, ini: i === 0 ? INICIO : TRECHOS[i - 1].fim }));
for (const s of segs) for (let k = 0; k < 400; k++) AMOSTRAS.push(cubic(s.ini, s.c1, s.c2, s.fim, k / 400));
AMOSTRAS.push(segs[segs.length - 1].fim);
const ACUM = [0];
for (let i = 1; i < AMOSTRAS.length; i++) {
  const [ax, ay] = AMOSTRAS[i - 1], [bx, by] = AMOSTRAS[i];
  ACUM.push(ACUM[i - 1] + Math.hypot(bx - ax, by - ay));
}
const TOTAL = ACUM[ACUM.length - 1];
/** Fração do caminho onde termina cada trecho (as pontas das curvas). */
export const PONTAS = TRECHOS.map((_, i) => ACUM[(i + 1) * 400] / TOTAL);

/** Ponto a uma fração s (0–1) do comprimento, com normal unitária (lado +1 = direita de quem desce). */
export function em(s: number) {
  const alvo = Math.min(Math.max(s, 0), 1) * TOTAL;
  let i = ACUM.findIndex((v) => v >= alvo);
  if (i <= 0) i = 1;
  const [x, y] = AMOSTRAS[i];
  const [px, py] = AMOSTRAS[i - 1];
  const len = Math.hypot(x - px, y - py) || 1;
  const tx = (x - px) / len, ty = (y - py) / len;
  return { x, y, tx, ty, nx: -ty, ny: tx };
}

const graus = (r: number) => (r * 180) / Math.PI;

/**
 * Posição de um item ao lado da mesa.
 * lado: +1/-1 (qual margem), dist: distância do eixo central,
 * olhar: direção (graus) para onde a imagem "aponta" originalmente (pessoas = -90, mão p/ direita = 0).
 */
export function lugar(s: number, lado: 1 | -1 | 0, dist: number, olhar = -90) {
  const p = em(s);
  const nx = p.nx * lado, ny = p.ny * lado;
  const x = p.x + nx * dist, y = p.y + ny * dist;
  // virado para o centro da mesa
  const alvo = lado === 0 ? 0 : graus(Math.atan2(-ny, -nx));
  const rot = lado === 0 ? 0 : alvo - olhar;
  return { x, y, rot, lado: p.x < W / 2 ? 1 : -1 };
}

export const pct = (v: number, base: number) => `${((v / base) * 100).toFixed(3)}%`;

export function caminho() {
  return `M ${INICIO.join(' ')} ` + TRECHOS.map((s) => `C ${s.c1.join(' ')} ${s.c2.join(' ')} ${s.fim.join(' ')}`).join(' ');
}
export function trechosD() {
  return segs.map((s) => ({ d: `M ${s.ini.join(' ')} C ${s.c1.join(' ')} ${s.c2.join(' ')} ${s.fim.join(' ')}`, toalha: s.toalha }));
}
