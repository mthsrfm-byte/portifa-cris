/* Painel de ajustes. Tudo o que muda aqui fica salvo num cookie, só no navegador de quem mexeu.
   Para valer para todo mundo: "copiar ajustes" baixa um js/config.js pronto (e copia o mesmo texto). */
(() => {
'use strict';
const C = window.__cris; if (!C) return;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const painel = $('#painel'), bt = $('#abre-painel');
if (window.PAINEL === false && !/[?&]ajustes/.test(location.search)) { bt.hidden = true; return; }

const CAIXAS = ['minúsculas', 'como escrito', 'MAIÚSCULAS'];
const ESTAMPAS = ['mista', 'xadrez tomate', 'xadrez cobalto', 'xadrez gema', 'listras', 'lisa'];
const CHAO = ['cobalto', 'gema', 'tomate', 'creme', 'tinta'], TINTAS = ['cobalto', 'tomate', 'tinta'];
const AMOSTRA = { fTit: 'cris bianchi', fTxt: 'Publicidade e conteúdo', fMao: 'tem lugar na mesa' };
const ABAS = [
  ['pronto', 'Seis combinações prontas. Escolha uma e depois refine nas outras abas.', []],
  ['letra', 'Três papéis: título, texto e letra de mão. Cada lista mostra a fonte de verdade.', [
    ['fTit', 'fonte de título', 'fonte', Object.keys(C.F_TIT)], ['peso', 'peso do título', 100, 900, 10], ['tit', 'tamanho dos títulos', .6, 1.4, .01], ['lh', 'entrelinha do título', .74, 1.2, .01], ['ls', 'espaço entre letras', -.06, .1, .005], ['caixa', 'caixa do título', CAIXAS],
    ['fTxt', 'fonte de texto', 'fonte', C.F_TXT], ['txt', 'tamanho do texto', .85, 1.3, .01], ['txtLh', 'entrelinha do texto', 1.2, 1.8, .02],
    ['fMao', 'letra de mão', 'fonte', Object.keys(C.F_MAO)], ['mao', 'tamanho da letra de mão', .7, 1.5, .02], ['maoCor', 'cor da letra de mão', 'cor', TINTAS]]],
  ['rabisco', 'O traço de lápis que sublinha, circula e aponta.', [
    ['rbEsp', 'espessura do traço', 1, 7, .1], ['rbTremor', 'tremor da mão', 0, 6, .1], ['rbOp', 'força do traço', 0, 1, .05], ['lapis', 'círculo em volta do projeto', 0, 2.5, .1], ['rabChao', 'rabiscos no chão', 0, 1.6, .05],
    ['grao', 'grão de papel', 0, .5, .01], ['rasgo', 'rasgo entre as seções', 0, 44, 1], ['respiro', 'respiro entre blocos', .6, 1.6, .02]]],
  ['começo', 'A primeira tela: o nome e a colagem. No computador, arraste as peças com o mouse: o lugar delas entra no copiar ajustes.', [
    ['hTit', 'tamanho do nome', .6, 1.25, .01], ['colN', 'quantas peças na colagem', 0, 12, 1], ['colEsc', 'tamanho das peças', .5, 1.6, .02], ['colRot', 'peças mais tortas', 0, 2.5, .05], ['colPar', 'peças voam ao rolar', 0, 2.5, .05]]],
  ['mesa', 'Quem senta, o que tem em cima e como a toalha é.', [
    ['comida', 'comida na mesa', 0, 2.2, .05], ['gente', 'gente em volta', 0, 1.7, .05], ['tamGente', 'tamanho da gente', .5, 1.4, .02], ['tamPrato', 'tamanho dos pratos', .6, 1.6, .02], ['bilhetes', 'bilhetes na mesa', 0, 6, 1],
    ['inclina', 'gente se inclina pro projeto', 0, 2, .05], ['abreEsp', 'pratos abrem espaço', 0, 2.5, .05], ['bracos', 'braços entrando pela borda', 0, 4, 1], ['tamBraco', 'tamanho dos braços', .6, 1.6, .02],
    ['estampa', 'estampa da toalha', ESTAMPAS], ['xadrez', 'tamanho da estampa', 24, 170, 2], ['larg', 'largura da mesa', 700, 1400, 10], ['curva', 'curva da mesa', 0, 900, 10], ['tremor', 'borda irregular', 0, 30, 1], ['sombra', 'sombra dos pratos', 0, 2.5, .1]]],
  ['câmera', 'Como a câmera passeia pela mesa e a cor do chão em cada trecho.', [
    ['zoom', 'zoom geral', .6, 1.6, .01], ['zoomFoco', 'aproxima no projeto', 0, .5, .01], ['zoomCel', 'zoom extra no celular', .7, 1.5, .01], ['giro', 'gira com a curva', 0, 1.2, .05], ['tilt', 'inclinação da mesa', 0, 24, 1],
    ['viagem', 'duração da viagem', 400, 1300, 20], ['pausa', 'pausa em cada projeto', .02, .085, .005],
    ['chao1', 'chão do primeiro projeto', 'cor', CHAO], ['chao2', 'chão do segundo', 'cor', CHAO], ['chao3', 'chão do terceiro', 'cor', CHAO], ['chao4', 'chão do quarto', 'cor', CHAO]]],
  ['movimento', 'Quanto as coisas se mexem. No zero o site fica parado.', [
    ['mov', 'movimento geral', 0, 2, .05], ['lenis', 'rolagem solta ou presa', .03, .3, .01], ['skew', 'título inclina ao rolar', 0, 2.5, .1], ['entrada', 'entrada dos pratos', 0, 1.6, .05], ['giroPrato', 'pratos giram', 0, 2, .05], ['fundo', 'profundidade da gente', 0, 3, .1]]],
  ['cartões', 'O cartão branco que apresenta cada projeto na mesa.', [
    ['cartLarg', 'largura', .8, 1.4, .02], ['cartTit', 'tamanho do nome', .6, 1.4, .02], ['cartRot', 'cartão mais torto', 0, 3, .1]]],
  ['trajetória', 'A lista de lugares onde ela trabalhou.', [
    ['tTit', 'tamanho do título', .6, 1.3, .01], ['tLin', 'tamanho dos nomes', .6, 1.5, .02], ['tDens', 'espaço entre as linhas', .5, 2, .05]]],
  ['processo', 'A faixa amarela que anda de lado.', [
    ['pTit', 'tamanho do título', .6, 1.3, .01], ['pNum', 'tamanho dos números', .4, 1.4, .02], ['pLarg', 'largura de cada passo', .7, 1.4, .02], ['pBraco', 'tamanho dos braços', .5, 1.6, .02]]],
  ['contato', 'O fechamento em vermelho.', [
    ['cTit', 'tamanho do título', .6, 1.2, .01], ['cCol', 'tamanho das colagens', .5, 1.6, .02]]],
];
const PRE = [
  ['editorial', 'serifa de revista e lápis', {}],
  ['revista', 'bodoni, papel creme, listras', { fTit: 'Bodoni Moda', peso: 600, lh: .92, caixa: 'como escrito', fTxt: 'Newsreader', txt: 1.06, fMao: 'Kristi', estampa: 'listras', chao1: 'creme', chao2: 'creme', chao3: 'creme', chao4: 'creme', rabChao: 1, gente: .8 }],
  ['rabisco', 'mais lápis, máquina de escrever', { fTit: 'Instrument Serif', lh: .9, fTxt: 'Courier Prime', fMao: 'Rock Salt', maoCor: 'tomate', rbEsp: 3.6, rbTremor: 3, rabChao: 1.2, lapis: 1.6, estampa: 'lisa', grao: .26 }],
  ['cartaz', 'letra gorda em maiúsculas', { fTit: 'Abril Fatface', lh: .94, caixa: 'MAIÚSCULAS', tit: .84, ls: 0, fTxt: 'Schibsted Grotesk', fMao: 'Permanent Marker', skew: 1.2, estampa: 'xadrez tomate', chao1: 'gema', chao2: 'cobalto', chao3: 'gema', chao4: 'tomate' }],
  ['calma', 'pouco movimento, mesa enxuta', { fTit: 'Young Serif', lh: .96, fTxt: 'Hanken Grotesk', fMao: 'La Belle Aurore', mov: .4, skew: 0, entrada: .4, comida: .7, gente: .7, bracos: 1, tilt: 3, giro: .3, estampa: 'xadrez cobalto', chao1: 'creme', chao2: 'creme', chao3: 'creme', chao4: 'creme' }],
  ['festa', 'mesa cheia e mais movimento', { fTit: 'Rozha One', fTxt: 'Familjen Grotesk', fMao: 'Covered By Your Grace', comida: 1.6, gente: 1.4, bracos: 4, mov: 1.4, zoomFoco: .24, tilt: 12, rabChao: 1.2 }],
];
let aba = 0;
const fmt = (v, passo) => (passo >= 1 ? v : (+v).toFixed(passo < .01 ? 3 : 2));

function controle([k, rot, a, b, st]) {
  const P = C.P;
  if (a === 'fonte') return `<div class="fsel" data-k="${k}"><span>${rot}</span><button type="button" aria-expanded="false" style="font-family:'${P[k]}'">${P[k]}</button><ul hidden>${b.map((f) => `<li><button type="button" data-v="${f}" aria-selected="${f === P[k]}" style="font-family:'${f}'">${AMOSTRA[k]}<small>${f}</small></button></li>`).join('')}</ul></div>`;
  if (a === 'cor') return `<div data-k="${k}"><span>${rot}</span><div class="cores">${b.map((c) => `<button type="button" data-v="${c}" aria-pressed="${c === P[k]}" aria-label="${c}" title="${c}" style="background:${C.HEX[c]}"></button>`).join('')}</div></div>`;
  if (Array.isArray(a)) return `<label class="r">${rot}<select data-k="${k}">${a.map((o) => `<option${o === P[k] ? ' selected' : ''}>${o}</option>`).join('')}</select></label>`;
  const f = k === 'peso' ? C.F_TIT[P.fTit] || {} : null, fixo = f && !f.peso;
  return `<label class="r">${rot}${fixo ? ' (esta fonte só tem um peso)' : ''}<output>${fmt(P[k], st)}</output><input type="range" data-k="${k}" min="${f && f.peso ? f.peso[0] : a}" max="${f && f.peso ? f.peso[1] : b}" step="${st}" value="${P[k]}"${fixo ? ' disabled' : ''}></label>`;
}
function corpo() {
  const [nome, dica, cs] = ABAS[aba];
  let h = `<div class="g"><p class="dica">${dica}</p>`;
  if (nome === 'pronto') h += `<div class="pre">${PRE.map(([n, d, o], i) => `<button type="button" data-pre="${i}"><b style="font-family:'${o.fTit || C.PADRAO.fTit}'">${n}</b><span>${d}</span></button>`).join('')}</div><button type="button" id="p-seed">embaralhar a mesa</button>`;
  else h += cs.map(controle).join('') + (nome === 'mesa' ? `<button type="button" id="p-seed">embaralhar a mesa</button>` : '') + `<button type="button" id="p-aba">voltar esta aba ao padrão</button>`;
  $('.corpo', painel).innerHTML = h + '</div>';
}
function monta() {
  painel.setAttribute('data-lenis-prevent', '');
  painel.innerHTML = `<header><span>ajustes</span><button type="button" id="px" aria-label="Fechar ajustes">×</button></header><div class="abas" role="tablist">${ABAS.map(([n], i) => `<button type="button" role="tab" data-aba="${i}" aria-selected="${i === aba}">${n}</button>`).join('')}</div><div class="corpo"></div><div class="bts"><button type="button" id="p-copia">copiar ajustes</button><button type="button" id="p-zera">voltar tudo ao padrão</button></div>`;
  corpo();
}
/* Copia e baixa o js/config.js inteiro: todos os valores de todas as abas e o centro de cada peça do topo. */
function arquivo() {
  const P = C.P, o = {}; for (const k of Object.keys(C.PADRAO)) o[k] = k === 'pecas' ? C.pecasAtuais() : P[k];
  const json = JSON.stringify(o, null, 2).replace(/\[\s+([-\d.]+),\s+([-\d.]+)\s+\]/g, '[$1, $2]');
  return `/* Ajustes fixos do site. Gerado pelo botão "copiar ajustes" em ${new Date().toLocaleDateString('pt-BR')}.

   1. Abra o site, clique em "ajustes" e mexa até gostar. No computador, dá para arrastar as peças do topo.
   2. Clique em "copiar ajustes". O navegador baixa um config.js novo e copia o mesmo texto.
   3. No GitHub, suba o config.js baixado na pasta js/ (Add file, Upload files) ou cole o texto
      no lugar de tudo o que está neste arquivo.
   4. Salve (commit). Em um minuto o site publicado já abre desse jeito para todo mundo.

   "pecas" é o centro de cada peça do topo, em % da largura e da altura da primeira tela,
   arrumadas numa tela de ${innerWidth} x ${innerHeight}. As outras telas partem daí. */
window.AJUSTES = ${json};

/* Quando o site estiver pronto para mandar a recrutadores, troque true por false
   para esconder o botão "ajustes". Você continua abrindo o painel pelo endereço
   com ?ajustes no final, por exemplo: https://seu-usuario.github.io/portifa-cris/?ajustes */
window.PAINEL = ${window.PAINEL === false ? 'false' : 'true'};
`;
}
async function copia(el) {
  const txt = arquivo(); C.salvaJa();
  try { await navigator.clipboard.writeText(txt); } catch (er) { const ta = document.createElement('textarea'); ta.value = txt; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/javascript' })); a.download = 'config.js'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  el.textContent = 'baixado e copiado: suba em js/'; setTimeout(() => { el.textContent = 'copiar ajustes'; }, 3200);
}
painel.addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'px') return alterna(false);
  if (b.dataset.aba) { aba = +b.dataset.aba; for (const x of $$('.abas button', painel)) x.setAttribute('aria-selected', x === b); corpo(); $('.corpo', painel).scrollTop = 0; return; }
  if (b.dataset.pre) { C.define({ ...PRE[+b.dataset.pre][2], seed: C.P.seed }); return; }
  if (b.id === 'p-seed') return C.set('seed', 1 + Math.floor(Math.random() * 9999));
  if (b.id === 'p-copia') return copia(b);
  if (b.id === 'p-zera') { C.define({}); corpo(); return; }
  if (b.id === 'p-aba') { const o = { ...C.P }; for (const [k] of ABAS[aba][2]) o[k] = C.BASE[k]; if (ABAS[aba][0] === 'começo') o.pecas = C.BASE.pecas; C.define(o); corpo(); return; }
  const fs = b.closest('.fsel');
  if (fs && b.parentElement === fs) { const ul = $('ul', fs), on = ul.hidden; ul.hidden = !on; b.setAttribute('aria-expanded', on); return; }
  const dono = b.closest('[data-k]');
  if (dono && b.dataset.v) { C.set(dono.dataset.k, b.dataset.v); corpo(); if (fs) $(`.fsel[data-k=${dono.dataset.k}]>button`, painel).focus(); }
});
painel.addEventListener('input', (e) => {
  const el = e.target, k = el.dataset.k; if (!k) return;
  C.set(k, el.type === 'range' ? +el.value : el.value);
  if (el.type === 'range') el.previousElementSibling.textContent = fmt(el.value, +el.step);
});
function alterna(v) {
  const on = v === undefined ? painel.hidden : v; painel.hidden = !on; bt.setAttribute('aria-expanded', on);
  if (on) $('.abas button[aria-selected=true]', painel).focus({ preventScroll: true }); else bt.focus({ preventScroll: true });
}
bt.addEventListener('click', () => alterna());
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !painel.hidden && $('#case').hidden) alterna(false); });
monta();
window.__cris.painel = alterna;
})();
