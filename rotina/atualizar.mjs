// Rotina diária: lê partidas de jogadores de Ranked de vários países na API oficial, calcula os decks fortes e grava dados.js.
// Roda no GitHub (.github/workflows/atualizar-decks.yml). A chave vem do secret CHAVE_CLASH e nunca é escrita em arquivo.
// LIGADA=sim grava dados.js. Qualquer outro valor só escreve rotina/relatorio.txt. O relatório não tem tags nem nomes de jogadores.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const RAIZ = process.env.RAIZ || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = process.env.API_CLASH || 'https://proxy.royaleapi.dev/v1';
const JOGADORES = +(process.env.JOGADORES || 4000), TOPO = +(process.env.TOPO || 1000), RITMO = +(process.env.RITMO || 150), DIA = 864e5;
const LIGADA = process.env.LIGADA === 'sim';
// Quantos dias de partidas guardar por modo. A Crown Series só acontece em fins de semana e falta no último da temporada.
const DIAS = { ranked: 7, crown: 21, guerra: 14 };
// partidas e jogadores: mínimo para um deck entrar. lista: mínimo de decks para substituir a lista anterior.
// peso: quantas partidas "médias" cada deck recebe antes de comparar; segura decks com pouca amostra.
const REGRA = {
  ranked: { partidas: 80, jogadores: 8, max: 80, lista: 30, peso: 600 }, // público amplo
  topo: { partidas: 80, jogadores: 8, max: 80, lista: 30, peso: 600 }, // 1.000 melhores do mundo
  pop: { partidas: 40, jogadores: 8, max: 60, lista: 30, peso: 600, popular: true }, // mais jogados do público amplo
  crown: { partidas: 40, jogadores: 8, max: 60, lista: 30, peso: 300 }, // duelo: só o fim de semana mais recente
  leve: { partidas: 25, jogadores: 4, max: 60, lista: 15, peso: 300 }, // duelo com poucos dados
  guerra: { partidas: 40, jogadores: 5, max: 50, lista: 20, peso: 600 },
};

const arq = f => path.join(RAIZ, f), rel = [], diz = t => { rel.push(t); console.log(t); };
const senha = String(process.env.CHAVE_CLASH || '').replace(/[\s"'\u200b\ufeff]/g, '').replace(/^Bearer/i, '');
const espera = ms => new Promise(r => setTimeout(r, ms));
const hash = (t, n) => createHash('sha256').update(t).digest('base64url').slice(0, n);
const chave = nome => String(nome).toLowerCase().replace(/\./g, '').replace(/ /g, '_').replace(/[^a-z0-9_-]/g, '');
const base = c => c.replace(/_(ev|hero)$/, '');
const num = v => (Number.isFinite(v) && v > 0 ? Math.floor(v) : 0);
const dataBR = t => new Date(t).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' });

/* ---------- API ---------- */
const conta = { pedidos: 0, limite: 0, falhas: 0 };
let proximo = 0;
async function api(rota) {
  for (let i = 0; i < 5; i++) {
    const agora = Date.now(), vez = Math.max(agora, proximo); proximo = vez + RITMO; await espera(vez - agora);
    conta.pedidos++;
    let r;
    try { r = await fetch(API + rota, { headers: { Authorization: 'Bearer ' + senha, Accept: 'application/json' }, signal: AbortSignal.timeout(15000) }); }
    catch { await espera(1000 * 2 ** i); continue; }
    if (r.ok) try { return await r.json(); } catch { await espera(1000 * 2 ** i); continue; }
    if (r.status === 403) { const ip = ((await r.text()).match(/\d+(\.\d+){3}/) || [])[0]; throw Error('A Supercell recusou a chave.' + (ip ? ` Ela precisa liberar o IP ${ip}.` : ' Confira o secret CHAVE_CLASH.')); }
    if (r.status === 429) { conta.limite++; const s = Math.min(60, +r.headers.get('retry-after') || 2 ** (i + 1)); proximo = Date.now() + s * 1000; continue; }
    if (r.status < 500) return null;
    await espera(1000 * 2 ** i);
  }
  conta.falhas++; return null;
}

/* ---------- partidas ---------- */
const modos = new Map(), formas = Array.from({ length: 8 }, () => ({})), exemplos = new Map();
export const classe = b => {
  const t = `${b.type || ''} ${b.gameMode?.name || ''} ${b.eventTag || ''}`;
  // Na API, o duelo competitivo de 4 decks (Crown Series) aparece como competitiveDuel | Competitive_Multideck.
  if (/crown.?series/i.test(t) || /^competitiveDuel$/i.test(b.type || '')) return 'crown';
  if (/^pathOfLegend$/i.test(b.type || '')) return 'ranked';
  if (/^riverRaceDuel/i.test(b.type || '') || (/^riverRacePvP$/i.test(b.type || '') && /CW_Battle/i.test(b.gameMode?.name || ''))) return 'guerra';
  return null;
};
// As três primeiras posições do deck são as de evolução, herói e livre. evolutionLevel: 1 = evolução, 2 = herói, 3 = os dois.
const forma = (c, i) => { const e = num(c.evolutionLevel); return i > 2 || !e ? '' : e === 1 ? '_ev' : e === 2 ? '_hero' : i === 1 ? '_hero' : '_ev'; };
const montar = cs => {
  if (!Array.isArray(cs) || cs.length !== 8) return null;
  const ks = cs.map(c => chave(c.name)); if (ks.some(k => !k) || new Set(ks).size !== 8) return null;
  cs.forEach((c, i) => { const e = num(c.evolutionLevel); formas[i][e] = (formas[i][e] || 0) + 1; });
  return ks.map((k, i) => k + forma(cs[i], i)).join(',');
};
export function ler(b) {
  const rotulo = `${b.type || '?'} | ${b.gameMode?.name || '?'}`, m = modos.get(rotulo) || { n: 0, rodadas: 0, classe: classe(b) || '-' };
  const A = b.team?.[0], B = b.opponent?.[0], rs = A?.rounds?.length ? A.rounds : null;
  m.n++; if (rs) m.rodadas++; modos.set(rotulo, m);
  if (!exemplos.has(rotulo)) exemplos.set(rotulo, `campos: ${Object.keys(b).join(',')} | lado: ${Object.keys(A || {}).join(',')}${rs ? ` | rodada: ${Object.keys(rs[0]).join(',')}` : ''} | cartas: ${A?.cards?.length} | deckSelection: ${b.deckSelection} | liga: ${b.leagueNumber} | eventTag: ${b.eventTag}`);
  const c = classe(b); if (!c || b.team?.length !== 1 || b.opponent?.length !== 1) return [];
  const t = Date.parse(String(b.battleTime).replace(/^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)(\.\d+)?Z?$/, '$1-$2-$3T$4:$5:$6Z')); if (!t) return [];
  const inverte = A.tag > B.tag, [P, Q] = inverte ? [B, A] : [A, B], out = [];
  const jogos = rs ? rs.map((_, i) => [P.rounds?.[i], Q.rounds?.[i]]) : [[P, Q]];
  jogos.forEach(([x, y], i) => {
    const dx = montar(x?.cards), dy = montar(y?.cards); if (!dx || !dy || !(x.crowns >= 0) || !(y.crowns >= 0) || x.crowns === y.crowns) return;
    out.push([hash(`${t}${P.tag}${Q.tag}${i}`, 12), t, c, dx, dy, x.crowns > y.crowns ? 1 : 0, hash(P.tag, 8), hash(Q.tag, 8)]);
  });
  return out;
}

const sortear = a => { for (let i = a.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [a[i], a[k]] = [a[k], a[i]]; } return a; };
// Amostra: uma parte do topo mundial e o resto sorteado nos rankings de todos os países, que alcançam jogadores bem menos fortes.
async function escolher() {
  const itens = async rota => { const j = await api(rota); return (j?.items || []).map(p => p.tag).filter(Boolean); };
  const d = new Date(), mes = k => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - k, 1)).toISOString().slice(0, 7);
  let topo = [];
  for (const r of ['/locations/global/pathoflegend/players', `/locations/global/pathoflegend/${mes(0)}/rankings/players`, `/locations/global/pathoflegend/${mes(1)}/rankings/players`]) if (!topo.length) { topo = await itens(r + '?limit=1000'); diz(`Topo mundial ${r}: ${topo.length} jogadores`); }
  const paises = ((await api('/locations?limit=400'))?.items || []).filter(l => l.isCountry).map(l => l.id), geral = new Set(); let com = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { for (let id; (id = paises.pop());) { const ts = await itens(`/locations/${id}/pathoflegend/players?limit=1000`); if (ts.length) com++; ts.forEach(t => geral.add(t)); } }));
  const mundo = new Set(topo); topo.forEach(t => geral.delete(t));
  diz(`Rankings de países: ${com} países, ${geral.size} jogadores fora do topo mundial`);
  return { topo: sortear(topo).slice(0, TOPO), geral: sortear([...geral]), mundo };
}
async function coletar() {
  const { topo, geral, mundo } = await escolher(), vistos = new Set(), fila = [], por = t => { if (t && !vistos.has(t)) { vistos.add(t); fila.push(t); } };
  topo.forEach(por); geral.slice(0, JOGADORES - fila.length).forEach(por); if (!fila.length) por(tagDoSite());
  // Se faltarem jogadores, completa com adversários de Ranked encontrados nas partidas.
  const curto = fila.length < JOGADORES, novas = new Map(); let lidos = 0, vazios = 0, i = 0, ativos = 0;
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (;;) {
      if (lidos + ativos >= JOGADORES) return;
      const tag = fila[i]; if (!tag) { if (!ativos) return; await espera(50); continue; }
      i++; ativos++;
      const log = await api(`/players/${encodeURIComponent(tag)}/battlelog`).finally(() => ativos--);
      lidos++; if (!Array.isArray(log) || !log.length) { vazios++; continue; }
      const grupo = mundo.has(tag) ? 't' : 'g';
      for (const b of log) { for (const r of ler(b)) if (grupo === 't' || !novas.has(r[0])) novas.set(r[0], [...r, grupo]); if (curto && classe(b) === 'ranked') por(b.opponent?.[0]?.tag); }
    }
  }));
  diz(`Jogadores lidos: ${lidos} (${Math.min(topo.length, lidos)} do topo mundial, ${vazios} sem partidas visíveis)`);
  return novas;
}

/* ---------- decks ---------- */
const nomeEn = k => k === 'the_log' ? 'Log' : k.split('_').map(w => (w === 'pekka' ? 'PEKKA' : w[0].toUpperCase() + w.slice(1))).join(' ').replace('X-bow', 'X-Bow');
const APELIDO = [[/Mortar/, 'mortar'], [/E-Giant/, 'electro_giant'], [/PEKKA/, 'pekka'], [/Royal Hogs/, 'royal_hogs'], [/Recruits/, 'royal_recruits'], [/Hog (EQ|Cycle)/, 'hog_rider'], [/EQ/, 'earthquake'], [/Ram Rider/, 'ram_rider'], [/E-Barbs/, 'elite_barbarians'], [/Lumberloon/, 'lumberjack'], [/(Lumber|Lava)loon|Balloon/, 'balloon'], [/Lava/, 'lava_hound'], [/yard/, 'graveyard'], [/Drill/, 'goblin_drill'], [/Bush/, 'suspicious_bush'], [/Log Bait/, 'goblin_barrel'], [/X-Bow/, 'x-bow'], [/Elixir Golem/, 'elixir_golem'], [/^(?!Elixir).*Golem/, 'golem'], [/Mega Knight/, 'mega_knight'], [/Giant Skeleton/, 'giant_skeleton'], [/Goblin Giant/, 'goblin_giant'], [/^(Hero )?Giant (?!Skeleton)/, 'giant'], [/Minion Giant/, 'minion_giant'], [/Royal Giant/, 'royal_giant'], [/Three Musk/, 'three_musketeers'], [/Sparky/, 'sparky'], [/Clone/, 'clone'], [/Freeze/, 'freeze'], [/Night Witch/, 'night_witch'], [/Evo Witch/, 'witch'], [/(?<!Night |Evo |Mother )Witch/, 'witch'], [/Miner/, 'miner'], [/Wall Breakers/, 'wall_breakers'], [/Archer Queen/, 'archer_queen'], [/Goblinstein/, 'goblinstein'], [/Barbarian King/, 'barbarian_king'], [/Golden Knight/, 'golden_knight'], [/Skeleton Barrel/, 'skeleton_barrel'], [/Healer/, 'battle_healer']];
const REGRAS = [['lava_hound,balloon', 'Lavaloon'], ['lava_hound', 'Lava Hound'], ['lumberjack,balloon', 'Lumberloon'], ['golem', 'Golem Beatdown'], ['elixir_golem', 'Elixir Golem'], ['electro_giant', 'E-Giant Beatdown'], ['minion_giant', 'Minion Giant'], ['goblin_giant', 'Goblin Giant Beatdown'], ['x-bow', 'X-Bow Siege'], ['mortar,skeleton_barrel', 'Mortar Bait'], ['mortar,goblin_barrel', 'Mortar Bait'], ['mortar', 'Mortar Siege'], ['three_musketeers', 'Three Musketeers'], ['goblin_barrel', 'Log Bait'], ['suspicious_bush', 'Bush Bait'], ['graveyard', 'Graveyard Control'], ['royal_recruits', 'Recruits'], ['giant', 'Giant Beatdown'], ['giant_skeleton', 'Giant Skeleton Bridge Spam'], ['pekka', 'PEKKA Bridge Spam'], ['mega_knight', 'Mega Knight'], ['royal_giant', 'Royal Giant'], ['royal_hogs', 'Royal Hogs'], ['ram_rider', 'Ram Rider Bridge Spam'], ['battle_ram', 'Battle Ram Bridge Spam'], ['hog_rider', 'Hog Cycle'], ['balloon', 'Balloon Cycle'], ['goblin_drill', 'Goblin Drill Cycle'], ['sparky', 'Sparky'], ['skeleton_barrel', 'Skeleton Barrel Bait'], ['wall_breakers', 'Wall Breakers Cycle'], ['miner', 'Miner Control']];
// Cartas que, no fim do nome, fariam a página classificar o deck no estilo errado.
const FORA = new Set(['ice_golem', 'golem', 'elixir_golem', 'sparky', 'mega_knight', 'lava_hound', 'graveyard', 'x-bow', 'three_musketeers']);
export function nomear(id, nomes, usados, elixir = {}) {
  const cs = id.split(','), bs = new Set(cs.map(base)), ord = s => s.split(',').sort().join(), alvo = ord(id), alvoB = [...bs].sort().join();
  const livre = n => { if (usados.has(n)) return ''; usados.add(n); return n; };
  let perto = null, mais = 5, igual = '';
  for (const [k, n] of nomes) {
    if (ord(k) === alvo) { if (livre(n)) return n; }
    const kb = k.split(',').map(base); if (kb.slice().sort().join() === alvoB) igual ||= n;
    const q = kb.filter(c => bs.has(c)).length, raiz = n.split(' com ')[0].replace(/ (\d\.\d|clássico)/g, '');
    if (q > mais && APELIDO.every(([re, c]) => !re.test(raiz) || bs.has(c))) { mais = q; perto = { raiz, kb: new Set(kb) }; }
  }
  if (igual && livre(igual)) return igual;
  const regra = REGRAS.find(([c]) => c.split(',').every(x => bs.has(x)));
  const raiz = perto?.raiz || regra?.[1] || nomeEn([...bs].sort((a, b) => (elixir[b] || 0) - (elixir[a] || 0))[0]);
  const naRaiz = new Set([...(regra?.[0].split(',') || []), ...APELIDO.filter(([re]) => re.test(raiz)).map(x => x[1])]);
  const extras = cs.map(c => [c, base(c)]).filter(([, b]) => !FORA.has(b) && !naRaiz.has(b) && !raiz.includes(nomeEn(b)))
    .sort((a, b) => (perto ? perto.kb.has(a[1]) - perto.kb.has(b[1]) : 0) || (elixir[b[1]] || 0) - (elixir[a[1]] || 0)).map(([, b]) => nomeEn(b));
  for (const e of extras) { const n = livre(`${raiz} com ${e}`); if (n) return n; }
  for (const e of extras) for (const f of extras) if (e !== f) { const n = livre(`${raiz} com ${e} e ${f}`); if (n) return n; }
  return raiz;
}
export function somar(partidas, R) {
  const ds = new Map(), n = { jogos: 0 };
  for (const p of partidas) { n.jogos++; for (const [d, ganhou, j] of [[p[3], p[5], p[6]], [p[4], 1 - p[5], p[7]]]) {
    const cs = d.split(','), k = cs.map(base).sort().join(), v = cs.slice().sort().join();
    if (!ds.has(k)) ds.set(k, new Map()); const vs = ds.get(k); if (!vs.has(v)) vs.set(v, { v: 0, n: 0, j: new Set(), ordem: new Map() });
    const o = vs.get(v); o.n++; o.v += ganhou; o.j.add(j); o.ordem.set(d, (o.ordem.get(d) || 0) + 1);
  } }
  const maior = m => [...m].sort((a, b) => b[1] - a[1])[0][0];
  // De cada deck fica só a versão mais usada (mesmas 8 cartas, evoluções e heróis diferentes contam como versões).
  const bons = [...ds.values()].map(vs => [...vs.values()].sort((a, b) => b.n - a.n)[0]).filter(o => o.n >= R.partidas && o.j.size >= R.jogadores)
    .map(o => ({ id: maior(o.ordem), n: o.n, j: o.j.size, wr: 100 * o.v / o.n, s: (o.v + R.peso / 2) / (o.n + R.peso) }));
  if (R.popular) return { decks: bons.sort((a, b) => b.n - a.n).slice(0, R.max), distintos: ds.size, bons: bons.length, jogos: n.jogos };
  // 60% das vagas para os decks de melhor resultado e o resto para os mais jogados, para um deck popular nunca sumir da lista.
  const top = bons.slice().sort((a, b) => b.s - a.s).slice(0, Math.round(R.max * 0.6)), pop = bons.filter(o => !top.includes(o)).sort((a, b) => b.n - a.n).slice(0, R.max - top.length);
  return { decks: [...top, ...pop].sort((a, b) => b.s - a.s), distintos: ds.size, bons: bons.length, jogos: n.jogos };
}

// Relatório: quanto cada estilo é usado e vence no topo mundial e no público geral, contando todos os decks, sem amostra mínima.
function comparar(partidas) {
  const fam = { t: new Map(), g: new Map() }, dk = { t: new Map(), g: new Map() }, tot = { t: 0, g: 0 };
  const soma = (m, k, w) => { const o = m.get(k) || [0, 0]; o[0]++; o[1] += w; m.set(k, o); };
  for (const p of partidas) if (p[2] === 'ranked') for (const [d, w] of [[p[3], p[5]], [p[4], 1 - p[5]]]) {
    const g = p[8] === 't' ? 't' : 'g', bs = d.split(',').map(base), r = REGRAS.find(([c]) => c.split(',').every(x => bs.includes(x)));
    tot[g]++; soma(fam[g], r ? r[1] : 'Outros', w); soma(dk[g], bs.sort().join(), w);
  }
  const uso = (g, k) => 100 * (fam[g].get(k)?.[0] || 0) / (tot[g] || 1), wr = (g, k) => { const o = fam[g].get(k); return o ? (100 * o[1] / o[0]).toFixed(1) : '-'; };
  diz(''); diz(`== Estilos de Ranked: topo mundial (${tot.t / 2} jogos) x público geral (${tot.g / 2} jogos)`);
  [...new Set([...fam.t.keys(), ...fam.g.keys()])].sort((a, b) => uso('g', b) - uso('g', a)).forEach(k => diz(`${k}: uso ${uso('t', k).toFixed(1)}% x ${uso('g', k).toFixed(1)}%, vitória ${wr('t', k)}% x ${wr('g', k)}%`));
  for (const [g, n] of [['t', 'topo mundial'], ['g', 'público geral']]) { diz(''); diz(`== Decks mais jogados: ${n}`); [...dk[g]].sort((a, b) => b[1][0] - a[1][0]).slice(0, 15).forEach(([k, o]) => diz(`${o[0]} partidas, ${(100 * o[1] / o[0]).toFixed(1)}%: ${k}`)); }
}

// Confrontos: quanto um estilo de deck vence o outro em Ranked, somando topo mundial e público geral.
// Com poucos jogos, a estimativa fica perto do que se espera pela força geral dos dois estilos (PUXA partidas "médias").
const PUXA = 100, estilo = d => { const bs = d.split(',').map(base); return REGRAS.findIndex(([c]) => c.split(',').every(x => bs.includes(x))); };
export function confrontos(partidas) {
  const geral = REGRAS.map(() => [0, 0]), pares = new Map(); let jogos = 0;
  for (const p of partidas) {
    if (p[2] !== 'ranked') continue;
    let a = estilo(p[3]), b = estilo(p[4]), v = p[5]; if (a < 0 || b < 0) continue;
    jogos++; if (a === b) continue;
    geral[a][0]++; geral[a][1] += v; geral[b][0]++; geral[b][1] += 1 - v;
    if (a > b) { [a, b] = [b, a]; v = 1 - v; }
    const k = a + ',' + b, o = pares.get(k) || [0, 0]; o[0]++; o[1] += v; pares.set(k, o);
  }
  const chance = geral.map(([n, v]) => (v + PUXA / 2) / (n + PUXA)).map(x => x / (1 - x));
  const lista = [...pares].map(([k, [n, v]]) => { const [a, b] = k.split(',').map(Number), p0 = chance[a] / (chance[a] + chance[b]); return [a, b, n, +(100 * (v + PUXA * p0) / (n + PUXA)).toFixed(1)]; }).filter(x => x[2] >= 50).sort((x, y) => y[2] - x[2]);
  return { jogos, estilos: REGRAS, pares: lista.map(x => x.join()).join(' '), lista };
}

/* ---------- arquivos ---------- */
const abrir = (f, vars) => new Function(fs.readFileSync(arq(f), 'utf8') + `;return{${vars.map(v => `${v}:typeof ${v}==="undefined"?undefined:${v}`).join()}}`)();
const tagDoSite = () => { try { const t = String(abrir('config.js', ['TAG']).TAG || '').toUpperCase().replace(/[#\s]/g, ''); return /^[0289PYLQGRJCUV]{3,14}$/.test(t) ? '#' + t : ''; } catch { return ''; } };
const mil = n => (n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' milhões' : n >= 1000 ? Math.round(n / 1000) + ' mil' : String(n));
const HIST = 'historico/partidas-v2.ndjson.gz', HIST1 = 'historico/partidas.ndjson.gz';
const lerGz = f => { try { return zlib.gunzipSync(fs.readFileSync(arq(f))).toString('utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };
// As primeiras execuções só liam o topo mundial e não marcavam o grupo.
const lerHist = () => [...lerGz(HIST1).map(p => [...p.slice(0, 8), 't']), ...lerGz(HIST)];
// Semana de quarta a terça: cada fim de semana de duelo cai inteiro em uma só.
const semana = t => Math.floor((t / DIA - 6) / 7);
function periodo(ps) { const ts = ps.map(p => p[1]).sort((a, b) => a - b), q = x => dataBR(ts[Math.floor(x * (ts.length - 1))]); return `${q(0.02).slice(0, 5)} a ${q(0.98)}`; }
// Escolhe as partidas de cada lista. A segunda opção só vale se a primeira não tiver decks suficientes.
function opcoes(partidas) {
  const de = m => partidas.filter(p => p[2] === m), rk = de('ranked'), geral = rk.filter(p => p[8] !== 't'), cr = de('crown');
  const ss = [...new Set(cr.map(p => semana(p[1])))].sort((a, b) => b - a), ult = cr.filter(p => semana(p[1]) === ss[0]), dois = cr.filter(p => semana(p[1]) >= (ss[1] ?? ss[0]));
  const amplo = 'jogadores de Ranked de vários países', topo = 'jogadores entre os 1.000 melhores do mundo';
  return {
    ranked: [[geral, amplo], [rk, amplo + ' e do topo mundial']], topo: [[rk.filter(p => p[8] === 't'), topo]], pop: [[geral, amplo], [rk, amplo + ' e do topo mundial']],
    // Duelo: último fim de semana, depois os dois últimos; só então afrouxa o mínimo, na mesma ordem.
    crown: [[ult, REGRA.crown], [dois, REGRA.crown], [ult, REGRA.leve], [dois, REGRA.leve]].map(([p, r]) => [p, amplo + ' e do topo mundial', r]), guerra: [[de('guerra'), amplo + ' e do topo mundial']],
  };
}

async function cartas(velho) {
  const todas = await api('/cards'), tag = tagDoSite(), p = tag ? await api(`/players/${encodeURIComponent(tag)}`) : null;
  const linha = (c, tem) => [chave(c.name), c.id - 26000000, c.rarity === 'champion' ? 'k' : c.rarity[0], tem ? c.level + 16 - c.maxLevel : 0, tem ? num(c.evolutionLevel) : 0, num(c.maxEvolutionLevel), num(c.elixirCost), tem ? num(c.count) : 0].join(',');
  const vale = l => /^[a-z0-9_-]+,\d+,[crelk],\d+,\d+,\d+,\d+,\d+$/.test(l), m = new Map(), por = ls => ls.forEach(l => { if (vale(l)) m.set(l.split(',')[0], l); });
  por((todas?.items || []).filter(c => c.name && c.rarity).map(c => linha(c, false)));
  const doJogo = p?.cards?.length > 50; por(doJogo ? p.cards.map(c => linha(c, true)) : []);
  // Mantém as cartas antigas que a API não devolveu; sem perfil, mantém os níveis anteriores.
  for (const l of velho.CARTAS.split(' ')) if (!m.has(l.split(',')[0]) || !doJogo) m.set(l.split(',')[0], l);
  return { texto: [...m.values()].sort().join(' '), nome: doJogo && p.name ? String(p.name) : velho.JOGADOR, doJogo, total: m.size };
}

async function principal() {
  const ini = Date.now();
  diz(`Relatório da rotina de decks, ${new Date(ini).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })}`); diz(`Modo: ${LIGADA ? 'valendo' : 'teste (não altera o site)'}`); diz('');
  if (!senha) throw Error('Falta o secret CHAVE_CLASH em Settings > Secrets and variables > Actions.');
  const velho = abrir('dados.js', ['ATUALIZADO', 'JOGADOR', 'NIVEIS', 'BATALHAS', 'FONTES', 'AVISOS', 'CARTAS', 'RANKED', 'RANKED_TOPO', 'RANKED_POP', 'CROWN', 'GUERRA', 'CONFRONTOS']);
  const novas = await coletar(), todas = new Map();
  for (const p of [...lerHist(), ...novas.values()]) if (p[1] >= ini - DIAS[p[2]] * DIA && p[1] <= ini + DIA && (p[8] === 't' || !todas.has(p[0]))) todas.set(p[0], p);
  const partidas = [...todas.values()];
  fs.mkdirSync(arq('historico'), { recursive: true }); fs.writeFileSync(arq(HIST), zlib.gzipSync(partidas.map(p => JSON.stringify(p)).join('\n'))); fs.rmSync(arq(HIST1), { force: true });
  diz(`Partidas: ${novas.size} lidas hoje, ${partidas.length} guardadas (Ranked ${DIAS.ranked} dias, duelo ${DIAS.crown}, guerra ${DIAS.guerra})`); diz(`Pedidos à API: ${conta.pedidos}, avisos de limite: ${conta.limite}, falhas: ${conta.falhas}`);

  const col = await cartas(velho), info = Object.fromEntries(col.texto.split(' ').map(l => { const x = l.split(','); return [x[0], +x[6]]; }));
  diz(`Cartas: ${col.total}, níveis ${col.doJogo ? 'lidos do jogo' : 'mantidos dos dados anteriores'}`);
  const nomes = new Map(Object.entries(JSON.parse(fs.readFileSync(arq('rotina/nomes.json'), 'utf8')))), usados = new Set(), apelidos = new Map(), hoje = dataBR(ini);
  const F = velho.FONTES || { ranked: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: velho.BATALHAS.ranked, peso: 8000 }, crown: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: velho.BATALHAS.crown, peso: 4000 }, guerra: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: '', peso: 1500 } };
  const L = { ranked: velho.RANKED, topo: velho.RANKED_TOPO || '', pop: velho.RANKED_POP || '', crown: velho.CROWN, guerra: velho.GUERRA }, op = opcoes(partidas);
  for (const m of ['ranked', 'topo', 'pop', 'crown', 'guerra']) {
    const serve = (s, r) => s.decks.length >= r.lista && s.decks.every(d => d.id.split(',').every(c => base(c) in info));
    let [ps, quem, r = REGRA[m]] = op[m][0], s = somar(ps, r), ok = serve(s, r);
    for (const [p2, q2, r2 = REGRA[m]] of op[m].slice(1)) if (!ok) { const s2 = somar(p2, r2); if (serve(s2, r2)) { ps = p2; quem = q2; r = r2; s = s2; ok = true; } }
    diz(''); diz(`== ${m}: ${s.jogos} jogos, ${s.distintos} decks diferentes, ${s.bons} com amostra mínima (${r.partidas} partidas e ${r.jogadores} jogadores). ${ok ? 'Lista nova pronta' : (L[m] ? `Mantém a lista de ${F[m]?.ate}` : 'Lista fica vazia')}. Partidas de ${ps.length ? periodo(ps) : '-'}`);
    usados.clear();
    // O mesmo deck leva o mesmo nome em todas as listas.
    const ls = s.decks.map(d => { let nome = apelidos.get(d.id); if (!nome || usados.has(nome)) nome = nomear(d.id, nomes, usados, info); usados.add(nome); if (!apelidos.has(d.id)) apelidos.set(d.id, nome); return { ...d, nome }; });
    ls.slice(0, 25).forEach((d, i) => diz(`${String(i + 1).padStart(2)}. ${d.nome} | ${d.wr.toFixed(1)}% | ${d.n} partidas | ${d.j} jogadores | ${d.id}`));
    if (ok) { L[m] = ls.map(d => [d.id, d.nome, d.wr.toFixed(1), d.n < 1000 ? d.n : (d.n / 1000).toFixed(1) + 'K'].join('|')).join('\n'); F[m] = { de: 'API', quem, ate: periodo(ps).slice(-10), periodo: periodo(ps), partidas: mil(s.jogos), peso: r.peso }; }
  }
  comparar(partidas);
  const { lista, ...cf } = confrontos(partidas), CF = cf.jogos >= 5000 ? { periodo: periodo(partidas.filter(p => p[2] === 'ranked')), ...cf } : velho.CONFRONTOS || null;
  diz(''); diz(`== Confrontos de estilos: ${cf.jogos} jogos, ${lista.length} pares com 50 partidas ou mais${cf.jogos >= 5000 ? '' : '. Poucos jogos: mantém os anteriores'}`);
  lista.filter(x => x[2] >= 300).sort((x, y) => Math.abs(y[3] - 50) - Math.abs(x[3] - 50)).slice(0, 15).forEach(([a, b, n, p]) => diz(`${REGRAS[p >= 50 ? a : b][1]} ${Math.max(p, 100 - p).toFixed(1)}% contra ${REGRAS[p >= 50 ? b : a][1]}, ${n} partidas`));
  const dias = new Map(); for (const p of partidas) if (p[2] === 'crown') { const d = new Date(p[1]).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', weekday: 'short', day: '2-digit', month: '2-digit' }); dias.set(d, [(dias.get(d)?.[0] || 0) + 1, p[1]]); }
  diz(''); diz('== Jogos de duelo por dia'); [...dias].sort((a, b) => a[1][1] - b[1][1]).forEach(([d, [n]]) => diz(`${d}: ${n}`));
  diz(''); diz('== Tipos de partida encontrados (tipo | modo: quantidade, com rodadas, uso)');
  [...modos].sort((a, b) => b[1].n - a[1].n).slice(0, 40).forEach(([k, v]) => diz(`${k}: ${v.n}, ${v.rodadas}, ${v.classe}`));
  diz(''); diz('== Formato dos tipos mais comuns'); [...modos].sort((a, b) => b[1].rodadas - a[1].rodadas || b[1].n - a[1].n).slice(0, 12).forEach(([k]) => diz(`${k} -> ${exemplos.get(k)}`));
  diz(''); diz('== evolutionLevel por posição da carta no deck'); formas.forEach((f, i) => diz(`${i + 1}: ${JSON.stringify(f)}`));

  const iso = new Date(ini).toISOString().slice(0, 10), av = Object.fromEntries(Object.entries(velho.AVISOS || {}).filter(([, a]) => a.ate >= iso)), J = JSON.stringify;
  const novo = `// Gerado por rotina/atualizar.mjs em ${hoje}. Não edite à mão.
// carta: nome,id-26000000,raridade(k=campeão),nível(0=não tem),desbloqueado(1=evolução 2=herói 3=ambos),existe(idem),elixir,cópias
const ATUALIZADO = ${J(hoje)};
const JOGADOR = ${J(col.nome)};
const NIVEIS = ${J(col.doJogo ? hoje : velho.NIVEIS || velho.ATUALIZADO)};
const FONTES = ${J(F)};
const AVISOS = ${J(av)};
const CARTAS = \`${col.texto}\`;

// Decks: cartas|nome|vitória %|partidas
const RANKED = \`${L.ranked}\`;

const RANKED_TOPO = \`${L.topo}\`;

const RANKED_POP = \`${L.pop}\`;

const CROWN = \`${L.crown}\`;

// Guerra de clãs (também 4 decks sem repetir carta)
const GUERRA = \`${L.guerra}\`;

// Estilos contra estilos em Ranked. pares: estilo a, estilo b, partidas, % de vitória de a
const CONFRONTOS = ${J(CF)};
`;
  const t = new Function(novo + ';return[RANKED,CROWN,GUERRA,RANKED_TOPO,RANKED_POP]')();
  if (t.some(x => x.split('\n').some(l => l && !/^([a-z0-9_-]+,){7}[a-z0-9_-]+\|[^|<>]+\|\d+(\.\d+)?\|[\d.]+[KM]?$/.test(l)))) throw Error('O arquivo novo saiu com um deck inválido. Nada foi alterado.');
  diz(''); if (LIGADA) { fs.writeFileSync(arq('dados.js'), novo); diz('dados.js atualizado.'); } else diz('Teste concluído. O site não foi alterado.');
  diz(`Tempo: ${Math.round((Date.now() - ini) / 1000)} s`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await principal(); } catch (e) { diz(''); diz('ERRO: ' + e.message); process.exitCode = 1; }
  fs.writeFileSync(arq('rotina/relatorio.txt'), rel.join('\n') + '\n');
}
