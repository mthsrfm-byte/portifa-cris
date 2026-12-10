(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const sm = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const cubo = (e) => 1 - Math.pow(1 - clamp(e), 3);
const mob = () => matchMedia('(max-width:820px)').matches;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const raiz = document.documentElement;
const DIM = window.DIM || {}, PROJ = window.PROJETOS || [], BILHETES = window.BILHETES || [];
const rng = (a) => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- parâmetros ---------- */
const PADRAO = {
  fTit: 'Gloock', peso: 400, tit: 1, lh: .92, ls: -.015, caixa: 'minúsculas',
  fTxt: 'Instrument Sans', txt: 1, txtLh: 1.5, fMao: 'Reenie Beanie', mao: 1, maoCor: 'cobalto',
  rbEsp: 2.6, rbTremor: 1.6, rbOp: 1, grao: .14, rasgo: 24, respiro: 1,
  hTit: 1, colN: 12, colEsc: 1, colRot: 1, colPar: 1,
  comida: 1, gente: 1, tamGente: .8, tamPrato: 1, larg: 1000, curva: 420, tremor: 9, xadrez: 74, estampa: 'mista', sombra: 1, seed: 7, bilhetes: 6,
  inclina: 1, abreEsp: 1, bracos: 2, tamBraco: 1, lapis: 1,
  zoom: 1, zoomFoco: .16, zoomCel: 1, giro: .5, tilt: 7, viagem: 760, pausa: .05, chao1: 'cobalto', chao2: 'gema', chao3: 'tomate', chao4: 'cobalto', rabChao: .6,
  mov: 1, lenis: .1, skew: .6, entrada: 1, giroPrato: .5, fundo: 1,
  cartLarg: 1, cartTit: 1, cartRot: 1,
  tTit: 1, tLin: 1, tDens: 1,
  pTit: 1, pNum: 1, pLarg: 1, pBraco: 1,
  cTit: 1, cCol: 1,
  pecas: {},
};
const F_TIT = {
  'Gloock': { fator: 1, lh: .92 },
  'Instrument Serif': { fator: 1.14, lh: .9 },
  'Fraunces': { peso: [100, 900], pad: 600, v: '"SOFT" 0,"WONK" 0,"opsz" 144', fator: 1, lh: .9 },
  'Bodoni Moda': { peso: [400, 900], pad: 600, v: '"opsz" 96', fator: 1, lh: .92 },
  'DM Serif Display': { fator: 1.04, lh: .94 },
  'Playfair Display': { peso: [400, 900], pad: 700, fator: 1, lh: .94 },
  'Abril Fatface': { fator: .96, lh: .94 },
  'Young Serif': { fator: .95, lh: .96 },
  'Rozha One': { fator: 1, lh: .92 },
  'Bricolage Grotesque': { peso: [200, 800], pad: 800, larg: '75%', v: '"opsz" 96', fator: 1.1, lh: .86 },
};
const F_TXT = ['Instrument Sans', 'Schibsted Grotesk', 'Hanken Grotesk', 'Familjen Grotesk', 'DM Sans', 'Work Sans', 'Bricolage Grotesque', 'Newsreader', 'Courier Prime', 'Xanh Mono'];
const F_MAO = { 'Reenie Beanie': 1.5, 'Covered By Your Grace': 1.3, 'Zeyada': 1.45, 'Kristi': 1.5, 'Nothing You Could Do': 1.05, 'Homemade Apple': .9, 'Rock Salt': .78, 'La Belle Aurore': 1.15, 'Just Me Again Down Here': 1.45, 'Permanent Marker': .95 };
const COR = { cobalto: [35, 70, 180], gema: [244, 203, 53], tomate: [209, 44, 33], creme: [246, 242, 231], tinta: [40, 39, 34], branco: [255, 255, 255] };
const HEX = { cobalto: '#2346B4', gema: '#F4CB35', tomate: '#D12C21', creme: '#F6F2E7', tinta: '#282722', branco: '#FFFFFF' };
const GEO = new Set(['comida', 'gente', 'tamGente', 'tamPrato', 'larg', 'curva', 'tremor', 'seed', 'bilhetes', 'pausa']);
const SO_CANVAS = new Set(['sombra', 'zoom', 'zoomFoco', 'zoomCel', 'giro', 'mov', 'entrada', 'giroPrato', 'fundo', 'inclina', 'abreEsp', 'bracos', 'tamBraco', 'lapis', 'rabChao', 'chao1', 'chao2', 'chao3', 'chao4', 'cartRot', 'colPar']);
/* O que a pessoa mexeu no painel fica num cookie de um ano (e no localStorage, se o cookie falhar).
   Guarda só o que difere do padrão do site: quando o config.js muda, o resto acompanha. */
const CHAVE = 'cris-v4', ANO = 31536000;
const BASE = { ...PADRAO, ...(window.AJUSTES || {}) };
for (const k of Object.keys(BASE)) if (!(k in PADRAO)) delete BASE[k];
const igual = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
function lido() {
  const m = document.cookie.match(new RegExp('(?:^|; )' + CHAVE + '=([^;]+)'));
  try { if (m) return JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) {}
  try { return JSON.parse(localStorage.getItem(CHAVE) || '{}'); } catch (e) { return {}; }
}
let P = { ...BASE, ...lido() };
for (const k of Object.keys(P)) if (!(k in PADRAO)) delete P[k];
if (!P.pecas || typeof P.pecas !== 'object') P.pecas = {};
function salvaJa() {
  const d = {}; for (const k of Object.keys(P)) if (!igual(P[k], BASE[k])) d[k] = P[k];
  const j = JSON.stringify(d), vazio = j === '{}', dir = location.pathname.replace(/[^/]*$/, '') || '/';
  try { if (vazio) localStorage.removeItem(CHAVE); else localStorage.setItem(CHAVE, j); } catch (e) {}
  document.cookie = `${CHAVE}=${vazio ? '' : btoa(unescape(encodeURIComponent(j)))};max-age=${vazio ? 0 : ANO};path=${dir};samesite=lax`;
}
let salvaT = 0;
const salva = () => { clearTimeout(salvaT); salvaT = setTimeout(salvaJa, 200); };

/* ---------- imagens ---------- */
const BMP = {};
const im = (n) => { if (!BMP[n]) { const i = new Image(); i.decoding = 'async'; i.src = `img/${n}.webp`; BMP[n] = i; } return BMP[n]; };
const prop = (n) => (DIM[n] ? DIM[n][1] / DIM[n][0] : 1);
const SIL = {};
function silhueta(n) {
  if (SIL[n]) return SIL[n]; const i = BMP[n]; if (!i || !i.complete || !i.naturalWidth) return null;
  const c = document.createElement('canvas'), k = Math.min(1, 220 / i.naturalWidth); c.width = Math.ceil(i.naturalWidth * k); c.height = Math.ceil(i.naturalHeight * k);
  const g = c.getContext('2d'); g.drawImage(i, 0, 0, c.width, c.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgba(40,39,34,.26)'; g.fillRect(0, 0, c.width, c.height);
  return (SIL[n] = c);
}
function poeImgs(r = document) { for (const i of $$('img[data-n]', r)) { const n = i.dataset.n; i.src = `img/${n}.webp`; if (DIM[n]) { i.width = DIM[n][0]; i.height = DIM[n][1]; } i.draggable = false; } }
poeImgs();
const nomes = (p) => Object.keys(DIM).filter((k) => k.startsWith(p)).sort();
const POOL = {
  gente: [...nomes('gente-'), ...nomes('conv-cima-').filter((n) => n !== 'conv-cima-2')],
  prato: nomes('prato-'), coisa: [...nomes('coisa-'), ...nomes('mesa-')], braco: nomes('braco-'),
};
const EM_PE = new Set(['coisa-01', 'coisa-02', 'coisa-07', 'coisa-08', 'coisa-12', 'prato-16', ...nomes('mesa-')]);

/* ---------- tipografia e variáveis ---------- */
function tipo() {
  const f = F_TIT[P.fTit] || F_TIT.Gloock, s = raiz.style, v = (k, x) => s.setProperty(k, x);
  v('--f-tit', `"${P.fTit}"`); v('--tit-peso', f.peso ? clamp(P.peso, f.peso[0], f.peso[1]) : 400);
  v('--tit-var', f.v || 'normal'); v('--tit-larg', f.larg || '100%'); v('--tit-fator', f.fator);
  v('--tit-esc', P.tit); v('--tit-lh', P.lh); v('--tit-ls', P.ls + 'em');
  v('--tit-caixa', { 'minúsculas': 'lowercase', 'como escrito': 'none', 'MAIÚSCULAS': 'uppercase' }[P.caixa] || 'lowercase'); v('--tit-caixa-n', P.caixa === 'MAIÚSCULAS' ? 'uppercase' : 'none');
  v('--f-txt', `"${P.fTxt}"`); v('--txt-esc', P.txt); v('--txt-lh', P.txtLh);
  v('--f-mao', `"${P.fMao}"`); v('--mao-fator', F_MAO[P.fMao] || 1.2); v('--mao-esc', P.mao); v('--mao-cor', P.maoCor === 'tomate' ? 'var(--tomate-campo)' : HEX[P.maoCor] || HEX.cobalto);
  v('--rb-esp', P.rbEsp); v('--rb-op', P.rbOp); v('--grao', P.grao); v('--rasgo', P.rasgo); v('--respiro', P.respiro);
  v('--inclina', calmo ? 0 : P.skew); v('--viagem', P.viagem);
  v('--h-esc', P.hTit); v('--t-esc', P.tTit); v('--t-lin', P.tLin); v('--t-dens', P.tDens); v('--p-esc', P.pTit); v('--p-num', P.pNum); v('--p-larg', P.pLarg); v('--p-braco', P.pBraco); v('--c-esc', P.cTit); v('--cart-larg', P.cartLarg); v('--cart-tit', P.cartTit);
  document.fonts && document.fonts.load(`400 40px "${P.fMao}"`).then(() => { largNota = {}; });
}

/* ---------- rabisco a lápis ---------- */
function traco(pts, R, trem) {
  const q = pts.map(([x, y], i) => (i === 0 || i === pts.length - 1) ? [x, y] : [x + (R() - .5) * 2 * trem, y + (R() - .5) * 2 * trem]);
  let d = `M${q[0][0].toFixed(1)} ${q[0][1].toFixed(1)}`;
  for (let i = 1; i < q.length - 1; i++) { const mx = (q[i][0] + q[i + 1][0]) / 2, my = (q[i][1] + q[i + 1][1]) / 2; d += `Q${q[i][0].toFixed(1)} ${q[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
  const u = q[q.length - 1]; return d + `L${u[0].toFixed(1)} ${u[1].toFixed(1)}`;
}
const reta = (x0, y0, x1, y1, arco = 0) => { const n = Math.max(3, Math.round(Math.hypot(x1 - x0, y1 - y0) / 22)), o = []; for (let i = 0; i <= n; i++) { const t = i / n; o.push([lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(t * Math.PI) * arco]); } return o; };
function forma(t, w, h, R, trem) {
  const T = (p) => traco(p, R, trem);
  if (t === 'linha') return T(reta(1, h * .5, w - 1, h * .45 + R() * h * .2, (R() - .5) * 3));
  if (t === 'sub') return T(reta(2, h * .32, w - 2, h * .22, h * .12)) + T(reta(w * .93, h * .7, w * .2, h * .8, -h * .1));
  if (t === 'circ') { const p = [], n = 30, a0 = -2.5; for (let i = 0; i <= n * 1.14; i++) { const a = a0 + i / n * 6.283, k = 1 - i / n * .05; p.push([w / 2 + Math.cos(a) * (w / 2 - 3) * k, h / 2 + Math.sin(a) * (h / 2 - 3) * k]); } return T(p); }
  if (t === 'seta') { const p = []; for (let i = 0; i <= 10; i++) { const u = i / 10; p.push([lerp(w * .04, w * .86, u), lerp(h * .1, h * .82, u * u) ]); } const fx = w * .86, fy = h * .82; return T(p) + T(reta(fx, fy, fx - w * .22, fy - h * .02)) + T(reta(fx, fy, fx - w * .06, fy - h * .3)); }
  if (t === 'hach') { let d = ''; for (let i = 0; i < 7; i++) { const x = w * (.05 + i * .13); d += T(reta(x, h * .9, x + w * .16, h * .1)); } return d; }
  return T(reta(w * .5, 2, w * .5, h - 2)) + T(reta(w * .1, h * .25, w * .9, h * .75)) + T(reta(w * .9, h * .25, w * .1, h * .75));
}
let rbId = 0;
const rbObs = 'IntersectionObserver' in window ? new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add('on'); rbObs.unobserve(e.target); } }, { rootMargin: '0px 0px -5% 0px' }) : null;
function rabiscos(r = document) {
  for (const el of $$('svg.rb', r)) {
    const w = el.clientWidth, h = el.clientHeight; if (!w || !h) continue;
    if (!el._id) { el._id = ++rbId; el.setAttribute('aria-hidden', 'true'); if (!el.closest('.cartao')) { if (calmo || !rbObs) el.classList.add('on'); else rbObs.observe(el); } }
    if (el._w === w && el._h === h && el._tr === P.rbTremor) continue; el._w = w; el._h = h; el._tr = P.rbTremor;
    el.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const t = el.dataset.t; el.innerHTML = `<path d="${forma(t, w, h, rng(el._id * 71), P.rbTremor)}"/><path d="${forma(t, w, h, rng(el._id * 71 + 9), P.rbTremor * 1.4)}"/>`;
    for (const p of el.children) p.style.setProperty('--l', Math.ceil(p.getTotalLength()) + 2);
  }
}
function grao() {
  const c = document.createElement('canvas'); c.width = c.height = 180; const g = c.getContext('2d'), d = g.createImageData(180, 180), R = rng(77);
  for (let i = 0; i < d.data.length; i += 4) { const v = R(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v < .5 ? 40 : 255; d.data[i + 3] = Math.pow(R(), 2.2) * 150; }
  g.putImageData(d, 0, 0); $('.grao').style.backgroundImage = `url(${c.toDataURL()})`;
}

/* ---------- mundo ---------- */
const tracado = $('#tracado'), palco = $('#palco'), plano = $('#plano'), cena = $('#cena'), ctx = cena.getContext('2d'), banq = $('#mesa');
let S = [], L = 1, N = 1, HW = 500, sK = [], sF = 1, secs = [], itens = [], travs = [], rabs = [], armas = [], KF = [], padroes = {}, largNota = {};
const caminho = (pts) => { let d = `M ${pts[0][0]} ${pts[0][1]}`; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], k = (y1 - y0) * .5; d += ` C ${x0} ${y0 + k}, ${x1} ${y1 - k}, ${x1} ${y1}`; } return d; };
function em(s) {
  const f = clamp(s / L) * N, i = Math.min(N - 1, Math.floor(f)), t = f - i, a = S[i], b = S[i + 1];
  let tx = lerp(a.tx, b.tx, t), ty = lerp(a.ty, b.ty, t); const l = Math.hypot(tx, ty) || 1; tx /= l; ty /= l;
  const fora = s < 0 ? s : s > L ? s - L : 0;
  return { x: lerp(a.x, b.x, t) + tx * fora, y: lerp(a.y, b.y, t) + ty * fora, tx, ty };
}
function ruido(R, n, passo) {
  const base = Array.from({ length: Math.ceil(n / passo) + 3 }, () => R() * 2 - 1), out = new Float32Array(n + 1);
  for (let i = 0; i <= n; i++) { const f = i / passo, j = Math.floor(f), t = f - j, c = (1 - Math.cos(t * Math.PI)) / 2; out[i] = lerp(base[j], base[j + 1], c) * .75 + (R() * 2 - 1) * .25; }
  return out;
}
function rabChao(R, tipoR, tam) {
  const p = new Path2D(), J = () => (R() - .5) * tam * .08;
  const lin = (x0, y0, x1, y1) => { p.moveTo(x0 + J(), y0 + J()); p.quadraticCurveTo((x0 + x1) / 2 + J() * 2, (y0 + y1) / 2 + J() * 2, x1 + J(), y1 + J()); };
  if (tipoR === 0) for (let i = 0; i < 8; i++) { const x = -tam / 2 + i * tam / 7; lin(x, tam * .4, x + tam * .22, -tam * .4); }
  else if (tipoR === 1) { for (let i = 0; i <= 56; i++) { const a = i * .42, r = tam * .06 + i * tam * .0085; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? p.lineTo(x + J() * .3, y + J() * .3) : p.moveTo(x, y); } }
  else if (tipoR === 2) { lin(-tam * .45, 0, tam * .45, 0); lin(0, -tam * .45, 0, tam * .45); lin(-tam * .32, -tam * .32, tam * .32, tam * .32); lin(tam * .32, -tam * .32, -tam * .32, tam * .32); }
  else if (tipoR === 3) { p.moveTo(-tam * .5, 0); for (let i = 1; i <= 9; i++) p.lineTo(-tam * .5 + i * tam / 9 + J(), (i % 2 ? -1 : 1) * tam * .16 + J()); }
  else if (tipoR === 4) { lin(-tam * .3, -tam * .3, tam * .3, tam * .3); lin(tam * .3, -tam * .3, -tam * .3, tam * .3); }
  else { for (let k = 0; k < 2; k++) for (let i = 0; i <= 26; i++) { const a = i / 24 * 6.283 + k, r = tam * (.4 - k * .05); const x = Math.cos(a) * r * 1.2 + J() * .4, y = Math.sin(a) * r * .8 + J() * .4; i ? p.lineTo(x, y) : p.moveTo(x, y); } }
  return p;
}
function monta() {
  const R = rng(P.seed * 9973 + 11), A = P.curva, seg = 2300;
  HW = P.larg / 2;
  tracado.setAttribute('d', caminho([[0, 0], [A, seg], [-A, seg * 2], [A * .85, seg * 3], [-A * .7, seg * 4], [0, seg * 4.75]]));
  L = tracado.getTotalLength(); N = Math.ceil(L / 16); S = [];
  for (let i = 0; i <= N; i++) { const s = i / N * L, a = tracado.getPointAtLength(s), b = tracado.getPointAtLength(Math.min(L, s + 8)), c = tracado.getPointAtLength(Math.max(0, s - 8)); const tx = b.x - c.x, ty = b.y - c.y, l = Math.hypot(tx, ty) || 1; S.push({ x: a.x, y: a.y, tx: tx / l, ty: ty / l }); }
  sK = [.2, .41, .62, .82].map((f) => f * L); sF = L - 150;
  const c = [.2, .41, .62, .83], h = P.pausa, s0 = 170;
  KF = [[0, s0, 0], [.06, s0 + 430, 1]]; sK.forEach((s, i) => KF.push([c[i] - h, s - 80, 1], [c[i] + h, s + 80, 0])); KF.push([.955, sF, 1], [1, sF + 1, 0]);

  const nL = ruido(R, N, 9), nR = ruido(R, N, 9), cortes = [0, (sK[0] + sK[1]) / 2, (sK[1] + sK[2]) / 2, (sK[2] + sK[3]) / 2, L];
  secs = [];
  for (let k = 0; k < 4; k++) {
    const i0 = Math.round(cortes[k] / L * N), i1 = Math.min(N, Math.round(cortes[k + 1] / L * N) + (k < 3 ? 3 : 0)), p = new Path2D(), dir = [];
    for (let i = i0; i <= i1; i++) {
      const q = S[i], wl = HW + nL[i] * P.tremor, wr = HW + nR[i] * P.tremor, pu = (i === i0 ? -1 : i === i1 ? 1 : 0) * (8 + R() * 18);
      const x = q.x - q.ty * wl + q.tx * pu, y = q.y + q.tx * wl + q.ty * pu; i === i0 ? p.moveTo(x, y) : p.lineTo(x, y);
      dir.push([q.x + q.ty * wr + q.tx * pu * .4, q.y - q.tx * wr + q.ty * pu * .4]);
    }
    for (let i = dir.length - 1; i >= 0; i--) p.lineTo(dir[i][0], dir[i][1]);
    p.closePath(); secs.push({ p, a: cortes[k], b: cortes[k + 1] });
  }
  const linha = (s) => { const q = em(s), lx = -q.ty * 3600, ly = q.tx * 3600; return [[q.x + lx, q.y + ly], [q.x - lx, q.y - ly]]; };
  const ls = [linha(-4000), linha(cortes[1] + 150), linha(cortes[2] + 150), linha(cortes[3] + 150), linha(L + 4000)];
  secs.forEach((sc, k) => { const f = new Path2D(), a = ls[k], b = ls[k + 1]; f.moveTo(a[0][0], a[0][1]); f.lineTo(a[1][0], a[1][1]); f.lineTo(b[1][0], b[1][1]); f.lineTo(b[0][0], b[0][1]); f.closePath(); sc.chao = f; sc.ini = k ? cortes[k] + 150 : -1e9; });
  const capDe = (s) => { let k = 0; for (let i = 1; i < 4; i++) if (s >= secs[i].ini) k = i; return k; };

  // rabiscos no chão
  rabs = []; { const Rr = rng(P.seed * 131 + 3);
    for (let s = -500; s < L + 500; s += 50 + Rr() * 90) { const lado = Rr() < .5 ? -1 : 1, q = em(s), d = HW + 240 + Rr() * 1000, tam = 110 + Rr() * 190; rabs.push({ x: q.x - q.ty * lado * d, y: q.y + q.tx * lado * d, r: Rr() * 6.283, tam, p: rabChao(Rr, Math.floor(Rr() * 6), tam), k: capDe(clamp(s, 0, L)) }); } }

  // itens
  const tp = P.tamPrato, tg = P.tamGente, notas = [], pratos = [], coisas = [], gente = [], ocup = [];
  travs = [];
  PROJ.forEach((pj, k) => { const q = em(sK[k]), w = Math.min(P.larg * .7, 690); travs.push({ t: 'trav', k, n: pj.img, x: q.x, y: q.y, w, h: w * prop(pj.img), f: k * 1.7 }); ocup.push([q.x, q.y, w * .52]); });
  BILHETES.slice(0, Math.round(P.bilhetes)).forEach(([f, u, txt]) => { const q = em(f * L), x = q.x - q.ty * u * HW, y = q.y + q.tx * u * HW; notas.push({ t: 'nota', x, y, w: 420, txt, r: (R() - .5) * .16 }); ocup.push([x, y, 190]); });
  const tenta = (lista, alvo, tam, sep, pool, tipoIt) => {
    let ord = [], guarda = 0;
    while (lista.length < alvo && guarda++ < alvo * 60) {
      if (!ord.length) ord = pool.slice().sort(() => R() - .5);
      const n = ord[ord.length - 1], w = lerp(tam[0], tam[1], R()) * tp, r = w * .5 * Math.max(.72, Math.min(1, prop(n) + .1)), s = 120 + R() * (L - 240), u = (R() * 2 - 1) * Math.max(40, HW - r * .72 - 30), q = em(s);
      const x = q.x - q.ty * u, y = q.y + q.tx * u;
      if (ocup.some((o) => Math.hypot(o[0] - x, o[1] - y) < (o[2] + r) * sep)) continue;
      ord.pop(); ocup.push([x, y, r]);
      const pe = EM_PE.has(n);
      lista.push({ t: tipoIt, n, x, y, w, h: w * prop(n), r: pe ? (R() - .5) * .34 : R() * 6.283, g: pe ? 0 : (R() < .5 ? -1 : 1) * (.5 + R()), f: R() * 6.283 });
    }
  };
  tenta(pratos, Math.round(L / 1000 * 6.4 * P.comida), [215, 300], .88, POOL.prato, 'prato');
  tenta(coisas, Math.round(L / 1000 * 8.5 * P.comida), [96, 150], .84, POOL.coisa, 'coisa');

  if (P.gente > 0) for (const lado of [1, -1]) {
    let ord = [], ant = '', n = '', ult = null, esp = 0, jit = R() * 26;
    const prox = () => { if (!ord.length) ord = POOL.gente.slice().sort(() => R() - .5); n = ord.pop(); if (n === ant && ord.length) { const o = ord.pop(); ord.push(n); n = o; } ant = n; };
    prox();
    for (let s = 290 + R() * 110; s < L - 250; s += 30) {
      const q = em(s), hh = 560 * tg, ww = hh / prop(n), nx = -q.ty * lado, ny = q.tx * lado, d = HW - 118 * tg + hh / 2 + jit, x = q.x + nx * d, y = q.y + ny * d;
      if (ult && Math.hypot(x - ult[0], y - ult[1]) < esp) continue;
      gente.push({ t: 'gente', n, x, y, w: ww, h: hh, r: Math.atan2(-nx, ny) + (R() - .5) * .22, nx, ny, f: R() * 6.283, g: R() - .5 });
      ult = [x, y]; esp = (ww * .9 + R() * 60) / P.gente; jit = R() * 26; prox();
    }
  }
  { const a = em(0), hh = 600 * tg, n = 'conv-cima-2'; gente.push({ t: 'gente', n, x: a.x - a.tx * (hh / 2 - 130 * tg), y: a.y - a.ty * (hh / 2 - 130 * tg), w: hh / prop(n), h: hh, r: Math.atan2(a.tx, -a.ty) + Math.PI, nx: -a.tx, ny: -a.ty, f: 1, g: .2, parado: 1 });
    const b = em(L), ch = 330 * tg, c2 = 'cadeira'; gente.push({ t: 'gente', n: c2, x: b.x + b.tx * (ch / 2 + 20), y: b.y + b.ty * (ch / 2 + 20), w: ch / prop(c2), h: ch, r: Math.atan2(-b.tx, b.ty) + Math.PI, nx: b.tx, ny: b.ty, f: 2, g: 0, parado: 1 }); }

  // braços que entram pela borda da tela, um conjunto por travessa
  const outros = POOL.braco.slice().sort(() => R() - .5); let ob = 0;
  armas = PROJ.map((pj) => [0, 1, 2, 3].map((j) => { let n = j ? outros[ob++ % outros.length] : pj.braco; if (j && n === pj.braco) n = outros[ob++ % outros.length]; im(n); return { n, j: (R() - .5) * .24, f: R() * 6.283 }; }));

  itens = [...coisas, ...pratos, ...notas, ...travs, ...gente];
  for (const it of itens) if (it.n) im(it.n);
  estampa(); alvos();
}

/* ---------- estampas ---------- */
function ladrilho(tipoE) {
  const c = document.createElement('canvas'), T = 256; c.width = c.height = T; const g = c.getContext('2d'), R = rng(tipoE.length * 31 + 5);
  g.fillStyle = '#F6F2E7'; g.fillRect(0, 0, T, T);
  const cor = { T: '#DA3024', C: '#2346B4', G: '#EDB91E' }[tipoE[1]];
  if (tipoE[0] === 'x') { g.globalAlpha = tipoE[1] === 'G' ? .82 : .62; g.fillStyle = cor; g.fillRect(0, 0, T, T / 2); g.fillRect(0, 0, T / 2, T); }
  if (tipoE[0] === 'l') { g.globalAlpha = .9; g.fillStyle = cor; for (const y of [18, 82, 146, 210]) g.fillRect(0, y, T, y % 128 === 18 ? 30 : 8); }
  g.lineCap = 'round';
  for (let i = 0; i < 1700; i++) {
    const x = R() * T, y = R() * T, l = 8 + R() * 22, a = -.62 + (R() - .5) * .7, escuro = R() < .22;
    g.globalAlpha = escuro ? .05 + R() * .06 : .09 + R() * .2; g.strokeStyle = escuro ? '#282722' : '#F6F2E7'; g.lineWidth = .8 + R() * 1.5;
    for (const ox of [-T, 0, T]) for (const oy of [-T, 0, T]) { g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke(); }
  }
  return c;
}
function estampa() {
  const mapa = { 'mista': ['xT', 'xC', 'xG', 'lT'], 'xadrez tomate': ['xT', 'xT', 'xT', 'xT'], 'xadrez cobalto': ['xC', 'xC', 'xC', 'xC'], 'xadrez gema': ['xG', 'xG', 'xG', 'xG'], 'listras': ['lT', 'lC', 'lT', 'lC'], 'lisa': ['oo', 'oo', 'oo', 'oo'] }[P.estampa] || ['xT', 'xC', 'xG', 'lT'];
  const k = (2 * P.xadrez) / 256;
  secs.forEach((s, i) => {
    const t = mapa[i]; if (!padroes[t]) padroes[t] = ladrilho(t);
    const pat = ctx.createPattern(padroes[t], 'repeat'); pat.setTransform(new DOMMatrix().rotateSelf(t[0] === 'l' ? 96 : 18).scaleSelf(k)); s.pat = pat;
  });
}
const TINTA = { branco: '#fff', sombra: 'rgba(40,39,34,.26)', fita: 'rgba(244,203,53,.95)' };
const corCap = (k) => COR[P['chao' + (k + 1)]] || COR.cobalto;
const claro = (c) => c[0] * .3 + c[1] * .59 + c[2] * .11 > 150;

/* ---------- câmera ---------- */
let qual = 1, lento = 0, ultQ = 0;
let vw = 1, vh = 1, pw = 1, ph = 1, offL = 0, offT = 0, dpr = 1, banqTop = 0, banqH = 1, camS = 170, vel = 0, ultY = 0, foco = [0, 0, 0, 0, 0], ultTilt = -1, ultCor = '';
function medidas() {
  vw = innerWidth; vh = palco.clientHeight || innerHeight;
  const tm = P.tilt + 6, fw = 1.05 + tm * .013, fh = 1.07 + tm * .017;
  pw = Math.ceil(vw * fw); ph = Math.ceil(vh * fh); offL = (pw - vw) / 2; offT = (ph - vh) / 2;
  Object.assign(plano.style, { left: -offL + 'px', top: -offT + 'px', width: pw + 'px', height: ph + 'px' });
  dpr = Math.min(devicePixelRatio || 1, 2) * qual; const px = pw * ph * dpr * dpr; if (px > 6.5e6) dpr *= Math.sqrt(6.5e6 / px);
  cena.width = Math.round(pw * dpr); cena.height = Math.round(ph * dpr);
  const r = banq.getBoundingClientRect(); banqTop = r.top + scrollY; banqH = r.height;
  cabeTitulos(); medeSecoes(); posPilha(); rabiscos(); pinta();
  // a travessa em foco vai para o meio do espaço que o cartão deixa livre
  const c0 = cartoes[0]; desvio = c0 ? clamp((c0.offsetLeft + c0.offsetWidth) / (2 * vw), .06, .2) : .09;
}
let desvio = .09;
// título nunca passa da borda: se a palavra mais longa não couber, a letra diminui só ali
function cabeTitulos() {
  for (const h of $$('.cartao h3, .passo h3, .traj h3, main > section h2.tit')) {
    h.style.fontSize = ''; const sobra = h.clientWidth / h.scrollWidth;
    if (sobra < 1) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) * sobra * .97).toFixed(1) + 'px';
  }
}
// cor do chão atrás da mesa (também aparece no rasgo do topo antes da mesa ser desenhada)
let kcAtual = 0;
function pinta() { const cor = corCap(kcAtual), corS = `rgb(${cor.join(',')})`; if (corS === ultCor) return; ultCor = corS; palco.style.backgroundColor = corS; palco.style.setProperty('--sobre', claro(cor) ? '#282722' : '#F6F2E7'); palco.style.setProperty('--chao', corS); }
function sDe(p) {
  for (let i = 1; i < KF.length; i++) if (p <= KF[i][0] || i === KF.length - 1) { const a = KF[i - 1], b = KF[i], t = clamp((p - a[0]) / (b[0] - a[0])); return lerp(a[1], b[1], b[2] ? t * .3 + sm(t) * .7 : t); }
  return sF;
}
const alvoEls = [], cartoes = [];
function alvos() {
  if (alvoEls.length) return;
  const cx = $('#alvos'), cc = $('#cartoes');
  PROJ.forEach((pj, k) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'trav'; b.setAttribute('aria-label', 'Abrir o projeto ' + pj.nome); b.addEventListener('click', () => abre(pj.id, b)); cx.append(b); alvoEls.push(b);
    const a = document.createElement('article'); a.className = 'cartao ' + (k % 2 ? 'dir' : 'esq');
    a.innerHTML = `<i class="fitinha"></i><p class="num ficha-t">exemplo ${k + 1} de ${PROJ.length}</p><h3 class="tit">${pj.nome}<svg class="rb" data-t="sub" data-cor="gema"></svg></h3><p>${pj.linha}</p><p class="meta ficha-t">${pj.ficha.papel}</p><button class="btn" type="button">abrir o projeto</button>`;
    a.querySelector('button').addEventListener('click', (e) => abre(pj.id, e.currentTarget)); cc.append(a); cartoes.push(a);
  });
  const a = document.createElement('article'); a.className = 'cartao esq fim';
  a.innerHTML = `<i class="fitinha"></i><h3 class="tit">esse lugar é seu</h3><p>Me conta o que o seu time precisa. Procuro estágio em marketing e conteúdo em São Paulo.</p><a class="btn" href="#contato">falar comigo</a>`;
  cc.append(a); cartoes.push(a);
}
const volta = (a) => { while (a > Math.PI) a -= 6.283; while (a < -Math.PI) a += 6.283; return a; };
function desenha(agora) {
  const t = agora / 1000, m = mob(), mov = calmo ? 0 : P.mov, ent = calmo ? 0 : P.entrada * Math.min(1, mov * 2), p = clamp((scrollY - banqTop) / Math.max(1, banqH - vh)), entra = clamp(1 - (banqTop - scrollY) / vh);
  const alvoS = sDe(p); camS = calmo ? alvoS : camS + (alvoS - camS) * .16;
  const q = em(camS), rot = Math.atan2(q.tx, q.ty) * P.giro, cs = Math.cos(rot), sn = Math.sin(rot);
  for (let k = 0; k < 4; k++) foco[k] = sm(1 - Math.abs(camS - sK[k]) / 470);
  foco[4] = sm(1 - Math.abs(camS - sF) / 420);
  const fmax = Math.max(foco[0], foco[1], foco[2], foco[3]), intro = sm(entra) * .5 + sm(p / .06) * .5;
  const ocupa = m ? .78 : clamp(lerp(.74, .5, (vw - 820) / 500), .5, .74);
  const z = vw * ocupa / P.larg * P.zoom * (m ? P.zoomCel : 1) * lerp(.76, 1, intro) * (1 + P.zoomFoco * fmax) * (1 - .1 * foco[4]);
  let fx = .5; if (!m) { fx += .14 * (1 - sm(p / .07)); for (let k = 0; k < 4; k++) fx += (k % 2 ? -desvio : desvio) * foco[k]; fx += desvio * foco[4]; }
  const ax = offL + vw * fx, ay = offT + vh * (m ? .36 : .5);
  const tela = (x, y) => [ax + z * ((x - q.x) * cs - (y - q.y) * sn), ay + z * ((x - q.x) * sn + (y - q.y) * cs)];

  let kc = 0; for (let k = 1; k < 4; k++) if (camS >= secs[k].ini) kc = k;
  kcAtual = kc; pinta();
  const tilt = Math.round((P.tilt + Math.abs(vel) * 3 * mov) * 20) / 20; if (tilt !== ultTilt) { ultTilt = tilt; plano.style.transform = tilt ? `rotateX(${tilt}deg)` : 'none'; }

  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cena.width, cena.height); ctx.globalAlpha = 1;
  ctx.setTransform(dpr * z * cs, dpr * z * sn, -dpr * z * sn, dpr * z * cs, dpr * (ax - z * (cs * q.x - sn * q.y)), dpr * (ay - z * (sn * q.x + cs * q.y)));
  ctx.imageSmoothingQuality = 'medium'; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  secs.forEach((s, k) => { ctx.fillStyle = `rgb(${corCap(k).join(',')})`; ctx.fill(s.chao); });
  if (P.rabChao > 0) { ctx.lineWidth = 5; for (const rb of rabs) { const [X, Y] = tela(rb.x, rb.y), mg = rb.tam * z; if (X < -mg || X > pw + mg || Y < -mg || Y > ph + mg) continue; ctx.save(); ctx.translate(rb.x, rb.y); ctx.rotate(rb.r); ctx.globalAlpha = P.rabChao * .5; ctx.strokeStyle = claro(corCap(rb.k)) ? '#282722' : '#F6F2E7'; ctx.stroke(rb.p); ctx.restore(); } ctx.globalAlpha = 1; }
  for (const s of secs) { ctx.save(); ctx.translate(10, 14); ctx.fillStyle = 'rgba(40,39,34,.2)'; ctx.fill(s.p); ctx.restore(); ctx.fillStyle = s.pat; ctx.fill(s.p); }

  // elipse de lápis em volta da travessa em foco
  if (P.lapis > 0) for (const tv of travs) { const f = sm((foco[tv.k] - .2) / .7); if (f < .01) continue;
    ctx.save(); ctx.translate(tv.x, tv.y); ctx.rotate(-rot); const R = rng(tv.k * 17 + 5), rx = tv.w * .6, ry = tv.h * .66, n = 46, tot = Math.round(n * 1.16 * f);
    for (let passe = 0; passe < 2; passe++) { ctx.beginPath(); for (let i = 0; i <= tot; i++) { const a = -2.3 + i / n * 6.283, k = 1 + i / n * .06 + passe * .02, x = Math.cos(a) * rx * k + (R() - .5) * 9, y = Math.sin(a) * ry * k + (R() - .5) * 9; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.lineWidth = (passe ? 3 : 5.5) * P.lapis; ctx.globalAlpha = passe ? .5 : .9; ctx.strokeStyle = '#282722'; ctx.stroke(); }
    ctx.restore(); ctx.globalAlpha = 1; }

  const sox = (7 * cs + 10 * sn) * P.sombra, soy = (-7 * sn + 10 * cs) * P.sombra; let sombra = false, camada = '';
  for (const it of itens) {
    const mg = (it.w * .75 + (it.t === 'gente' ? 300 : 60)) * z, [X0, Y0] = tela(it.x, it.y);
    if (X0 < -mg || X0 > pw + mg || Y0 < -mg || Y0 > ph + mg) continue;
    if (it.t !== camada) { camada = it.t; sombra = P.sombra > 0 && camada !== 'gente'; }
    const e = ent > 0 ? clamp((vh * 1.04 - (Y0 - offT)) / (vh * .24)) : 1, al = lerp(1, sm(e * 1.6), Math.min(1, ent));
    if (al < .01) continue;
    let x = it.x, y = it.y, r = it.r, sc = 1 - (1 - cubo(e)) * .14 * ent;
    if (it.t === 'nota') {
      r = -rot + it.r; const tam = 40 * (F_MAO[P.fMao] || 1.2) * .82; ctx.font = `400 ${tam}px "${P.fMao}", cursive`;
      const lw = largNota[it.txt] || (largNota[it.txt] = ctx.measureText(it.txt).width), w = lw + 64, hh = 92;
      ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(r); ctx.scale(sc, sc); ctx.fillStyle = TINTA.sombra; ctx.fillRect(-w / 2 + 7, -hh / 2 + 10, w, hh); ctx.fillStyle = TINTA.branco; ctx.fillRect(-w / 2, -hh / 2, w, hh);
      ctx.fillStyle = TINTA.fita; ctx.save(); ctx.translate(-w * .18, -hh / 2); ctx.rotate(-.06); ctx.fillRect(-46, -15, 92, 28); ctx.restore();
      ctx.fillStyle = HEX[P.maoCor] || HEX.cobalto; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.txt, 0, 4); ctx.restore(); continue;
    }
    const img = BMP[it.n]; if (!img || !img.complete || !img.naturalWidth) continue;
    if (it.t === 'prato' || it.t === 'coisa') {
      if (it.t === 'coisa') r += Math.sin(camS / 140 + it.f) * .07 * mov; else r += camS * .0007 * it.g * P.giroPrato * mov + (1 - e) * .5 * it.g * ent;
      if (P.abreEsp > 0) for (const tv of travs) { const f = foco[tv.k]; if (f < .02) continue; const dx = it.x - tv.x, dy = it.y - tv.y, d = Math.hypot(dx, dy) || 1, w = f * clamp(1 - (d - tv.w * .5) / 300); if (w > 0) { x += dx / d * 40 * P.abreEsp * w; y += dy / d * 40 * P.abreEsp * w; } }
    } else if (it.t === 'trav') { r = -rot + Math.sin(t * .9 + it.f) * .014 * mov; sc *= 1 + .08 * foco[it.k] + Math.sin(t * 1.4 + it.f) * .006 * mov; }
    else {
      const fora = (1 - cubo(e)) * 200 * ent; x += it.nx * fora + (it.x - q.x) * .035 * P.fundo; y += it.ny * fora + (it.y - q.y) * .035 * P.fundo;
      if (!it.parado) {
        r += Math.sin(t * 1.25 + it.f) * .02 * mov + vel * .05 * it.g * mov;
        if (P.inclina > 0) for (const tv of travs) { const f = foco[tv.k]; if (f < .02) continue; const dx = tv.x - it.x, dy = tv.y - it.y, d = Math.hypot(dx, dy) || 1; if (d > 1250) continue; const w = f * sm(1 - (d - 560) / 690) * P.inclina, passo = Math.min(70 * w, Math.max(0, d - tv.w * .5 - it.h * .32)); x += dx / d * passo; y += dy / d * passo; r += clamp(volta(Math.atan2(dx, -dy) - it.r), -.7, .7) * .42 * w + Math.sin(t * 2.2 + it.f) * .02 * w * mov; }
      }
    }
    ctx.globalAlpha = al;
    if (sombra) { const sl = silhueta(it.n); if (sl) { ctx.save(); ctx.translate(x + sox, y + soy); ctx.rotate(r); ctx.scale(sc, sc); ctx.drawImage(sl, -it.w / 2, -it.h / 2, it.w, it.h); ctx.restore(); } }
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(sc, sc); ctx.drawImage(img, -it.w / 2, -it.h / 2, it.w, it.h); ctx.restore();
  }
  ctx.globalAlpha = 1;

  // braços entram cortados pela borda da tela, nunca soltos no meio
  const nb = Math.round(P.bracos);
  if (nb > 0) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (const tv of travs) { const f = sm((foco[tv.k] - .12) / .75); if (f < .01) continue; const T = tela(tv.x, tv.y), esq = tv.k % 2 === 0;
      const angs = m ? [.12, Math.PI - .12, -.75, Math.PI + .75] : esq ? [-.28, .72, -1.1, .22] : [Math.PI + .28, Math.PI - .72, Math.PI + 1.1, Math.PI - .22];
      for (let j = 0; j < nb && j < 4; j++) { const ar = armas[tv.k][j], img = BMP[ar.n]; if (!img || !img.complete || !img.naturalWidth) continue;
        const a = angs[j] + ar.j, ux = Math.cos(a), uy = Math.sin(a); let tE = 1e9;
        if (ux > 0) tE = Math.min(tE, (offL + vw - T[0]) / ux); if (ux < 0) tE = Math.min(tE, (offL - T[0]) / ux); if (uy > 0) tE = Math.min(tE, (offT + vh - T[1]) / uy); if (uy < 0) tE = Math.min(tE, (offT - T[1]) / uy);
        let rT = .74 / Math.hypot(ux / (tv.w * .5 * z), uy / (tv.h * .5 * z)), W = 430 * z * P.tamBraco; const falta = tE - rT + 70;
        if (falta > W) { W = Math.min(falta, W * 1.3); if (falta > W) rT = tE + 70 - W; }
        const H = W * prop(ar.n), d0 = rT + (1 - f) * (W + 90) + Math.sin(t * 1.7 + ar.f) * 5 * mov, cx = T[0] + ux * (d0 + W / 2), cy = T[1] + uy * (d0 + W / 2), r = Math.atan2(-uy, -ux), sy = ux > 0 ? -1 : 1;
        const sl = silhueta(ar.n); if (sl && P.sombra > 0) { ctx.save(); ctx.translate(cx + 7, cy + 11); ctx.rotate(r); ctx.scale(1, sy); ctx.drawImage(sl, -W / 2, -H / 2, W, H); ctx.restore(); }
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(r); ctx.scale(1, sy); ctx.drawImage(img, -W / 2, -H / 2, W, H); ctx.restore();
      } } }

  for (const tv of travs) { const el = alvoEls[tv.k], w = tv.w * z, h = tv.h * z, [X, Y] = tela(tv.x, tv.y); el.style.cssText = `width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;transform:translate(${(X - w / 2).toFixed(1)}px,${(Y - h / 2).toFixed(1)}px)`; el.tabIndex = foco[tv.k] > .5 ? 0 : -1; }
  cartoes.forEach((el, k) => {
    const a = sm((foco[k] - .45) / .4), esq = el.classList.contains('esq'), on = a > .5;
    el.style.opacity = a.toFixed(3); el.classList.toggle('on', on); if (el._on !== on) { el._on = on; el.inert = !on; }
    el.style.transform = m ? `translateY(${((1 - a) * 40).toFixed(1)}px) rotate(${((k % 2 ? .8 : -.8) * P.cartRot).toFixed(2)}deg)` : `translate(${((1 - a) * (esq ? -70 : 70)).toFixed(1)}px,-50%) rotate(${(((k % 2 ? 1.6 : -2) * P.cartRot) + (1 - a) * (esq ? -6 : 6)).toFixed(2)}deg)`;
  });
  const ab = $('#abre'), ao = 1 - sm(p / .055); ab.style.opacity = ao.toFixed(3); ab.style.transform = `translateX(${((1 - ao) * -70).toFixed(1)}px) rotate(${((1 - ao) * -3).toFixed(2)}deg)`; ab.style.visibility = ao < .02 ? 'hidden' : 'visible';
}

/* ---------- herói em colagem ---------- */
const pilha = $('#pilha'), pcs = $$('.pc', pilha).sort((a, b) => a.dataset.o - b.dataset.o), t0 = performance.now() + 250;
/* Cada peça guarda o centro em % do topo (x, y), a largura e o giro.
   No desktop vale o que foi arrastado (P.pecas); no celular, data-m.
   Depois de pôr no lugar, a peça é encaixada: não entra embaixo do menu, papel não passa do rasgo,
   no máximo 12% dela sai pela lateral e nenhuma cobre o nome, a frase à mão ou o texto.
   Se cobrir, anda o mínimo possível até ficar livre. Assim a composição do desktop serve de 820 a 2560 px. */
const heroi = $('#heroi'), menuTopo = $('.nav');
function posPilha() {
  const m = mob(), hw = heroi.clientWidth, hh = heroi.clientHeight, livre = (menuTopo ? menuTopo.offsetHeight : 64) + 6, H0 = heroi.getBoundingClientRect();
  const caixa = (q) => [q.left - H0.left, q.top - H0.top, q.right - H0.left, q.bottom - H0.top];
  const so = (n) => { const g = document.createRange(); g.selectNodeContents(n); return caixa(g.getBoundingClientRect()); };
  // o que não pode ser coberto: o nome (só as letras), a frase à mão, o texto e os papéis com texto já postos
  const nome = $$('.heroi h1 .l').map((e) => so(e.firstChild)), fixo = [so($('.heroi .nota')), caixa($('.heroi .txt').getBoundingClientRect())], postos = [];
  pcs.forEach((el, i) => {
    const v = m ? el.dataset.m : el.dataset.d, on = !!v && i < P.colN; el.hidden = !on; if (!on) return;
    let [x, y, w, r] = v.split(',').map(Number); const sv = !m && P.pecas[el.dataset.o]; if (sv) [x, y] = sv;
    el.style.width = m ? w * P.colEsc + 'vw' : `min(${w * P.colEsc}vw,${(w * P.colEsc * 1.78).toFixed(1)}svh)`;
    const W = el.offsetWidth, H = el.offsetHeight, papel = i < 3, fx = W * .12, g = Math.abs(r * P.colRot) * Math.PI / 180;
    const bw = (W * Math.cos(g) + H * Math.sin(g)) / 2 + 10, bh = (W * Math.sin(g) + H * Math.cos(g)) / 2 + 10;
    const lim = ([a, b]) => [clamp(a, W / 2 - fx, hw - W / 2 + fx), clamp(b, livre + H / 2, hh - (papel ? P.rasgo + 14 + H / 2 : H * .25))];
    const p0 = lim([x / 100 * hw, y / 100 * hh]), d0 = (c) => Math.hypot(c[0] - p0[0], c[1] - p0[1]);
    // primeiro tenta desviar de tudo; se for preciso andar demais, aceita encostar nas letras do nome
    const acha = (ob) => {
      const bate = ([a, b]) => ob.filter(([l, t, rr, bb]) => a + bw > l && a - bw < rr && b + bh > t && b - bh < bb);
      if (!bate(p0).length) return p0;
      const sai = (c) => bate(c).flatMap(([l, t, rr, bb]) => [[rr + bw, c[1]], [l - bw, c[1]], [c[0], bb + bh], [c[0], t - bh]]).map(lim);
      const c1 = sai(p0), cs = [...c1, ...c1.flatMap(sai)].filter((c) => !bate(c).length && d0(c) < Math.max(W, H) * .8);
      return cs.length ? cs.reduce((a, c) => (d0(c) < d0(a) ? c : a)) : null;
    };
    const [cx, cy] = acha([...nome, ...fixo, ...postos]) || acha([...fixo, ...postos]) || p0;
    el.style.left = cx.toFixed(1) + 'px'; el.style.top = cy.toFixed(1) + 'px';
    if ($('.formu, .rasgo', el)) postos.push([cx - bw + 10, cy - bh + 10, cx + bw - 10, cy + bh - 10]);
    el._r = r * P.colRot; el._z = +el.dataset.z; el._x = cx / hw * 100; el._i = i; el._dx = el._dx || 0; el._dy = el._dy || 0;
  });
}
const pecasAtuais = () => Object.fromEntries(pcs.map((el) => [el.dataset.o, P.pecas[el.dataset.o] || el.dataset.d.split(',').slice(0, 2).map(Number)]));
function movePilha(agora) {
  const mov = calmo ? 0 : P.mov * P.colPar, sy = scrollY;
  for (const el of pcs) {
    if (el.hidden) continue;
    const e = calmo ? 1 : cubo((agora - t0 - el._i * 70) / 820), lado = el._x > 45 ? 1 : -1;
    const x = el._dx + lado * (1 - e) * vw * .6 + lado * sy * el._z * .08 * mov, y = el._dy - sy * el._z * .3 * mov + (1 - e) * vh * .2 * (el._i % 2 ? 1 : -1), r = el._r + (1 - e) * lado * 22 + sy * el._z * .011 * lado * mov + (el._pega ? 3 : 0);
    el.style.transform = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg)`;
  }
}
// no desktop, onde a peça foi solta vira a posição dela (entra no "copiar ajustes")
function guardaPeca(el) {
  if (mob() || (!el._dx && !el._dy)) return;
  const hw = heroi.clientWidth, hh = heroi.clientHeight, x = parseFloat(el.style.left) + el._dx, y = parseFloat(el.style.top) + el._dy;
  P.pecas = { ...P.pecas, [el.dataset.o]: [+(x / hw * 100).toFixed(1), +(y / hh * 100).toFixed(1)] }; el._dx = el._dy = 0; posPilha(); salva();
}
let topo = 20;
for (const el of pcs) {
  el.addEventListener('pointerdown', (ev) => {
    if (ev.pointerType === 'touch' || ev.button) return;
    ev.preventDefault(); el.setPointerCapture(ev.pointerId); el._pega = 1; el.style.zIndex = ++topo; const x0 = ev.clientX - el._dx, y0 = ev.clientY - el._dy;
    const mv = (e) => { el._dx = e.clientX - x0; el._dy = e.clientY - y0; }, fim = () => { el._pega = 0; guardaPeca(el); el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', fim); el.removeEventListener('pointercancel', fim); };
    el.addEventListener('pointermove', mv); el.addEventListener('pointerup', fim); el.addEventListener('pointercancel', fim);
  });
}

/* ---------- papel rasgado entre seções ---------- */
function rasga() {
  const R = rng(41), A = P.rasgo, dente = (n, amp) => Array.from({ length: n + 1 }, (_, i) => [i / n * 100, R() * amp]);
  $('#heroi').style.clipPath = `polygon(0 0,100% 0,${dente(26, A).reverse().map(([x, y]) => `${x.toFixed(1)}% calc(100% - ${y.toFixed(0)}px)`).join(',')})`;
  for (const s of ['#trajetoria', '#processo', '#contato']) $(s).style.clipPath = `polygon(${dente(28, A).map(([x, y]) => `${x.toFixed(1)}% ${y.toFixed(0)}px`).join(',')},100% 100%,0 100%)`;
}

/* ---------- trajetória, processo, contato ---------- */
const traj = $('#trajetoria'), proc = $('#processo'), cont = $('#contato'), trilho = $('#trilho'), soltos = $$('.solto'), pImgs = $$('.passo img');
let trajTop = 0, procTop = 0, procH = 1, contTop = 0, trilhoW = 1;
function medeSecoes() {
  trajTop = traj.getBoundingClientRect().top + scrollY;
  const r = proc.getBoundingClientRect(); procTop = r.top + scrollY; procH = r.height; contTop = cont.getBoundingClientRect().top + scrollY; trilhoW = trilho.scrollWidth;
  for (const el of soltos) { const [x, y, w, rr, zz] = el.dataset.p.split(',').map(Number); Object.assign(el.style, { left: x + '%', top: y + '%', width: w * (el.closest('.cont') ? P.cCol : 1) + 'vw' }); el._r = rr; el._z = zz || 1; el._c = !!el.closest('.cont'); }
}
function moveSecoes() {
  const mov = calmo ? 0 : P.mov, sy = scrollY;
  for (const el of soltos) { const d = el._c ? sy - contTop : clamp(sy - trajTop, -vh, vh * 1.5); el.style.transform = `translateY(${(-d * el._z * .14 * mov).toFixed(1)}px) rotate(${(el._r + d * .006 * el._z * mov).toFixed(2)}deg)`; }
  const pp = clamp((sy - procTop) / Math.max(1, procH - vh)), dist = Math.max(0, trilhoW - vw); trilho.style.transform = `translateX(${(-pp * dist).toFixed(1)}px)`;
  pImgs.forEach((el, i) => { const d = pp * 4 - i; el.style.transform = el.dataset.n.startsWith('colagem') ? `rotate(${(-8 + d * 7 * mov).toFixed(2)}deg)` : `rotate(${(-76 + d * 9 * mov).toFixed(2)}deg) translateX(${(-Math.abs(d) * 46 * mov).toFixed(1)}px)`; });
}

/* ---------- case aberto ---------- */
const caixa = $('#case'), corpoCase = $('#case-corpo'); let retorno = null, lenis = null;
const TITULO = document.title;
function htmlCase(pj, prox) {
  const f = pj.ficha;
  return `<header class="capa" style="background:${pj.bg};color:${pj.fg}">
    <div><p class="ex mao" style="color:${pj.nota}">projeto de exemplo, cliente inventado</p><h1 class="tit" id="case-t" tabindex="-1">${pj.nome}</h1><p class="lead">${pj.linha}</p></div>
    <img data-n="${pj.img}" alt="">
  </header>
  <dl class="fichac"><div><dt>cliente</dt><dd>${f.cliente}</dd></div><div><dt>ano</dt><dd>${f.ano}</dd></div><div><dt>meu papel</dt><dd>${f.papel}</dd></div><div><dt>ferramentas</dt><dd>${f.ferramentas}</dd></div></dl>
  <section class="desafio"><h2>o desafio</h2><div><p class="tit gde">${pj.desafio}</p><p>${pj.pedido}</p></div></section>
  <figure class="prancha"><img data-n="${pj.prancha}" alt="Prancha do projeto ${pj.nome}: ${pj.legenda}." loading="lazy"><figcaption class="mao"><svg class="rb seta" data-t="seta" data-cor="tomate"></svg>${pj.legenda}</figcaption></figure>
  <section class="feito"><h2>como eu fiz</h2><ol>${pj.passos.map(([t, d]) => `<li><svg class="rb" data-t="linha"></svg><h3 class="tit">${t}</h3><p>${d}</p></li>`).join('')}</ol></section>
  <section class="sist"><h2>cores e entregas</h2><ul class="paleta">${pj.paleta.map((c) => `<li><i style="background:${c}"></i><span>${c}</span></li>`).join('')}</ul><ul class="entregas">${pj.entregas.map((e) => `<li>${e}</li>`).join('')}</ul></section>
  <section class="aprendi"><p class="sub mao">o que eu aprendi</p><p class="tit gde">${pj.aprendi}</p><p class="aviso">Este projeto é um exercício de estudo. O cliente foi inventado e nada aqui foi publicado.</p></section>
  <a class="segue" id="case-s" href="#/${prox.id}" style="background:${prox.bg};color:${prox.fg}"><span>próximo projeto</span><strong class="tit">${prox.nome}</strong></a>`;
}
function mostra(id) {
  const i = PROJ.findIndex((p) => p.id === id), pj = PROJ[i];
  if (!pj) { caixa.hidden = true; lenis && lenis.start(); document.body.style.overflow = ''; if (retorno) { retorno.focus({ preventScroll: true }); retorno = null; } document.title = TITULO; return; }
  corpoCase.innerHTML = htmlCase(pj, PROJ[(i + 1) % PROJ.length]); poeImgs(corpoCase);
  caixa.hidden = false; caixa.scrollTop = 0; lenis && lenis.stop(); document.body.style.overflow = 'hidden'; document.title = pj.nome + ', projeto de exemplo. Cris Bianchi';
  rabiscos(corpoCase); $('#case-t').focus({ preventScroll: true });
}
function abre(id, de) { if (de) retorno = de; history.pushState({ c: id }, '', '#/' + id); mostra(id); }
function fecha() { if (history.state && history.state.c) history.back(); else { history.replaceState(null, '', location.pathname + location.search); mostra(null); } }
addEventListener('popstate', () => mostra((location.hash.match(/^#\/(.+)/) || [])[1] || null));
$('#case-x').addEventListener('click', fecha);
caixa.addEventListener('click', (e) => { const a = e.target.closest('#case-s'); if (!a) return; e.preventDefault(); const id = a.getAttribute('href').slice(2); history.replaceState({ c: id }, '', '#/' + id); mostra(id); });
caixa.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab') return; const f = $$('a,button,[tabindex]', caixa).filter((x) => !x.hidden), a = f[0], b = f[f.length - 1];
  if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
});
caixa.setAttribute('data-lenis-prevent', '');

/* ---------- navegação ---------- */
const menu = $('#menu'), btMenu = $('#abre-menu');
const fechaMenu = () => { menu.classList.remove('aberto'); btMenu.setAttribute('aria-expanded', 'false'); };
btMenu.addEventListener('click', () => { const on = !menu.classList.contains('aberto'); menu.classList.toggle('aberto', on); btMenu.setAttribute('aria-expanded', on); });
function vai(alvo) { const el = typeof alvo === 'string' ? $(alvo) : alvo; if (!el) return; if (lenis) lenis.scrollTo(el, { duration: 1.4 }); else el.scrollIntoView({ behavior: calmo ? 'auto' : 'smooth' }); }
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.startsWith('#/')) return;
  e.preventDefault(); fechaMenu(); if (!caixa.hidden) { history.replaceState(null, '', location.pathname + location.search); mostra(null); } vai(h === '#topo' ? document.body : h);
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (!caixa.hidden) fecha(); else fechaMenu(); } });

/* ---------- ajustes ---------- */
let refaz = 0, pend = 0;
const reflui = () => { if (pend) return; pend = 1; requestAnimationFrame(() => { pend = 0; medidas(); }); };
function aplica(k) {
  salva();
  if (GEO.has(k)) { refaz = 1; return; }
  if (k.startsWith('chao')) { ultCor = ''; pinta(); }
  if (SO_CANVAS.has(k)) return;
  if (k === 'xadrez' || k === 'estampa') return estampa();
  if (k === 'lenis') { if (lenis) lenis.options.lerp = P.lenis; return; }
  if (k === 'colN' || k === 'colEsc' || k === 'colRot' || k === 'pecas') return posPilha();
  if (k === 'rasgo') rasga();
  tipo(); reflui();
}
function tudo() { salva(); tipo(); rasga(); monta(); medidas(); if (lenis) lenis.options.lerp = P.lenis; }
function set(k, v) { if (!(k in PADRAO)) return; P[k] = v; if (k === 'fTit') { const f = F_TIT[v] || {}; P.lh = f.lh || .92; P.peso = f.pad || 400; } aplica(k); }

/* ---------- laço ---------- */
let ultVel = 9;
function laco(agora) {
  if (lenis) lenis.raf(agora);
  if (refaz) { refaz = 0; monta(); }
  const sy = scrollY, bruto = clamp((sy - ultY) / (vh * .045), -1, 1); ultY = sy; vel += (bruto - vel) * .14; if (Math.abs(vel) < .002) vel = 0;
  if (Math.abs(vel - ultVel) > .004) { ultVel = vel; raiz.style.setProperty('--vel', vel.toFixed(3)); }
  if (caixa.hidden) {
    if (sy < vh * 1.3) movePilha(agora);
    if (sy > banqTop - vh * 1.05 && sy < banqTop + banqH + 20) {
      desenha(agora); const dt = agora - ultQ; ultQ = agora;
      if (dt > 30 && dt < 200) lento++; else if (lento > 0) lento -= .5;
      if (lento > 45 && qual > .55) { qual = Math.max(.55, qual - .2); lento = 0; medidas(); }
    }
    if (sy > trajTop - vh * 1.2) moveSecoes();
  }
  requestAnimationFrame(laco);
}
let ultW = innerWidth;
addEventListener('resize', () => { if (innerWidth === ultW && mob()) return; ultW = innerWidth; reflui(); });
window.__cris = { PADRAO, BASE, F_TIT, F_TXT, F_MAO, HEX, desenha, set, tudo, pecasAtuais, salvaJa, get P() { return P; }, define(o) { P = { ...BASE, ...o }; for (const k of Object.keys(P)) if (!(k in PADRAO)) delete P[k]; tudo(); }, get lenis() { return lenis; } };

tipo(); rasga(); grao(); monta(); medidas();
if (!calmo && window.Lenis) { lenis = new window.Lenis({ lerp: P.lenis, autoRaf: false, anchors: false }); }
(document.fonts ? document.fonts.ready : Promise.resolve()).then(() => { largNota = {}; medidas(); });
addEventListener('load', () => { medidas(); const id = (location.hash.match(/^#\/(.+)/) || [])[1]; if (id) mostra(id); });
requestAnimationFrame(laco);
})();
