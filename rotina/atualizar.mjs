// Rotina diária: lê partidas dos melhores jogadores na API oficial, calcula os decks fortes e grava dados.js.
// Roda no GitHub (.github/workflows/atualizar-decks.yml). A chave vem do secret CHAVE_CLASH e nunca é escrita em arquivo.
// LIGADA=sim grava dados.js. Qualquer outro valor só escreve rotina/relatorio.txt. O relatório não tem tags nem nomes de jogadores.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const RAIZ = process.env.RAIZ || path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const API = process.env.API_CLASH || 'https://proxy.royaleapi.dev/v1';
const JOGADORES = +(process.env.JOGADORES || 1000), RITMO = +(process.env.RITMO || 200), DIAS = 7, DIA = 864e5;
const LIGADA = process.env.LIGADA === 'sim';
// Mínimos para um deck entrar na lista e para a lista nova substituir a anterior.
const REGRA = { ranked: { partidas: 80, jogadores: 8, max: 60, lista: 30 }, crown: { partidas: 50, jogadores: 5, max: 40, lista: 20 }, guerra: { partidas: 40, jogadores: 5, max: 50, lista: 20 } };
const PESO = 600; // quantas partidas "médias" cada deck recebe antes de comparar; segura decks com pouca amostra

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

async function coletar() {
  const vistos = new Set(), fila = [], por = t => { if (t && !vistos.has(t)) { vistos.add(t); fila.push(t); } };
  const d = new Date(), mes = k => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() - k, 1)).toISOString().slice(0, 7);
  for (const rota of ['/locations/global/pathoflegend/players?limit=1000', `/locations/global/pathoflegend/${mes(0)}/rankings/players?limit=1000`, `/locations/global/pathoflegend/${mes(1)}/rankings/players?limit=1000`]) {
    if (fila.length >= JOGADORES) break;
    const j = await api(rota), n = fila.length; (j?.items || []).forEach(p => por(p.tag)); diz(`Ranking ${rota.split('?')[0]}: ${j ? fila.length - n + ' jogadores' : 'sem resposta'}`);
  }
  const doRanking = fila.length; if (!fila.length) por(tagDoSite());
  // Se o ranking vier curto, completa com adversários de Ranked encontrados nas partidas.
  const novas = new Map(); let lidos = 0, vazios = 0, i = 0, ativos = 0;
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (;;) {
      if (lidos + ativos >= JOGADORES) return;
      const tag = fila[i]; if (!tag) { if (!ativos) return; await espera(50); continue; }
      i++; ativos++;
      const log = await api(`/players/${encodeURIComponent(tag)}/battlelog`).finally(() => ativos--);
      lidos++; if (!Array.isArray(log) || !log.length) { vazios++; continue; }
      for (const b of log) { for (const r of ler(b)) novas.set(r[0], r); if (doRanking < JOGADORES && classe(b) === 'ranked') por(b.opponent?.[0]?.tag); }
    }
  }));
  diz(`Jogadores lidos: ${lidos} (${Math.min(doRanking, lidos)} do ranking, ${vazios} sem partidas visíveis)`);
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
export function somar(partidas, modo) {
  const ds = new Map(), n = { jogos: 0 };
  for (const p of partidas) if (p[2] === modo) { n.jogos++; for (const [d, ganhou, j] of [[p[3], p[5], p[6]], [p[4], 1 - p[5], p[7]]]) {
    const cs = d.split(','), k = cs.map(base).sort().join(), v = cs.slice().sort().join();
    if (!ds.has(k)) ds.set(k, new Map()); const vs = ds.get(k); if (!vs.has(v)) vs.set(v, { v: 0, n: 0, j: new Set(), ordem: new Map() });
    const o = vs.get(v); o.n++; o.v += ganhou; o.j.add(j); o.ordem.set(d, (o.ordem.get(d) || 0) + 1);
  } }
  const R = REGRA[modo], maior = m => [...m].sort((a, b) => b[1] - a[1])[0][0];
  // De cada deck fica só a versão mais usada (mesmas 8 cartas, evoluções e heróis diferentes contam como versões).
  const bons = [...ds.values()].map(vs => [...vs.values()].sort((a, b) => b.n - a.n)[0]).filter(o => o.n >= R.partidas && o.j.size >= R.jogadores)
    .map(o => ({ id: maior(o.ordem), n: o.n, j: o.j.size, wr: 100 * o.v / o.n, s: (o.v + PESO / 2) / (o.n + PESO) }));
  const top = bons.slice().sort((a, b) => b.s - a.s).slice(0, Math.round(R.max * 0.75)), pop = bons.filter(o => !top.includes(o)).sort((a, b) => b.n - a.n).slice(0, R.max - top.length);
  return { decks: [...top, ...pop].sort((a, b) => b.s - a.s), distintos: ds.size, bons: bons.length, jogos: n.jogos };
}

/* ---------- arquivos ---------- */
const abrir = (f, vars) => new Function(fs.readFileSync(arq(f), 'utf8') + `;return{${vars.map(v => `${v}:typeof ${v}==="undefined"?undefined:${v}`).join()}}`)();
const tagDoSite = () => { try { const t = String(abrir('config.js', ['TAG']).TAG || '').toUpperCase().replace(/[#\s]/g, ''); return /^[0289PYLQGRJCUV]{3,14}$/.test(t) ? '#' + t : ''; } catch { return ''; } };
const mil = n => (n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' milhões' : n >= 1000 ? Math.round(n / 1000) + ' mil' : String(n));
const HIST = 'historico/partidas.ndjson.gz';
const lerHist = () => { try { return zlib.gunzipSync(fs.readFileSync(arq(HIST))).toString('utf8').split('\n').filter(Boolean).map(l => JSON.parse(l)); } catch { return []; } };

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
  const velho = abrir('dados.js', ['ATUALIZADO', 'JOGADOR', 'NIVEIS', 'BATALHAS', 'FONTES', 'AVISOS', 'CARTAS', 'RANKED', 'CROWN', 'GUERRA']);
  const novas = await coletar(), corte = ini - DIAS * DIA, todas = new Map();
  for (const p of [...lerHist(), ...novas.values()]) if (p[1] >= corte && p[1] <= ini + DIA) todas.set(p[0], p);
  const partidas = [...todas.values()];
  fs.mkdirSync(arq('historico'), { recursive: true }); fs.writeFileSync(arq(HIST), zlib.gzipSync(partidas.map(p => JSON.stringify(p)).join('\n')));
  diz(`Partidas: ${novas.size} lidas hoje, ${partidas.length} nos últimos ${DIAS} dias`); diz(`Pedidos à API: ${conta.pedidos}, avisos de limite: ${conta.limite}, falhas: ${conta.falhas}`);

  const col = await cartas(velho), info = Object.fromEntries(col.texto.split(' ').map(l => { const x = l.split(','); return [x[0], +x[6]]; }));
  diz(`Cartas: ${col.total}, níveis ${col.doJogo ? 'lidos do jogo' : 'mantidos dos dados anteriores'}`);
  const nomes = new Map(Object.entries(JSON.parse(fs.readFileSync(arq('rotina/nomes.json'), 'utf8')))), usados = new Set(), hoje = dataBR(ini);
  const F = velho.FONTES || { ranked: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: velho.BATALHAS.ranked, peso: 8000 }, crown: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: velho.BATALHAS.crown, peso: 4000 }, guerra: { de: 'DeckRoyale', ate: velho.ATUALIZADO, partidas: '', peso: 1500 } };
  const L = { ranked: velho.RANKED, crown: velho.CROWN, guerra: velho.GUERRA };
  for (const m of ['ranked', 'crown', 'guerra']) {
    const s = somar(partidas, m), ok = s.decks.length >= REGRA[m].lista && s.decks.every(d => d.id.split(',').every(c => base(c) in info));
    diz(''); diz(`== ${m}: ${s.jogos} jogos, ${s.distintos} decks diferentes, ${s.bons} com amostra mínima (${REGRA[m].partidas} partidas e ${REGRA[m].jogadores} jogadores). ${ok ? 'Lista nova pronta' : `Mantém a lista de ${F[m].ate}`}`);
    usados.clear();
    const ls = s.decks.map(d => ({ ...d, nome: nomear(d.id, nomes, usados, info) }));
    ls.slice(0, 25).forEach((d, i) => diz(`${String(i + 1).padStart(2)}. ${d.nome} | ${d.wr.toFixed(1)}% | ${d.n} partidas | ${d.j} jogadores | ${d.id}`));
    if (ok) { L[m] = ls.map(d => [d.id, d.nome, d.wr.toFixed(1), d.n < 1000 ? d.n : (d.n / 1000).toFixed(1) + 'K'].join('|')).join('\n'); F[m] = { de: 'API', ate: hoje, partidas: mil(s.jogos), peso: PESO }; }
  }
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

// Decks: cartas|nome|vitória %|partidas, últimos ${DIAS} dias
const RANKED = \`${L.ranked}\`;

const CROWN = \`${L.crown}\`;

// Guerra de clãs (também 4 decks sem repetir carta)
const GUERRA = \`${L.guerra}\`;
`;
  const t = new Function(novo + ';return[RANKED,CROWN,GUERRA,CARTAS]')();
  if (t.slice(0, 3).some(x => x.split('\n').some(l => !/^([a-z0-9_-]+,){7}[a-z0-9_-]+\|[^|<>]+\|\d+(\.\d+)?\|[\d.]+[KM]?$/.test(l)))) throw Error('O arquivo novo saiu com um deck inválido. Nada foi alterado.');
  diz(''); if (LIGADA) { fs.writeFileSync(arq('dados.js'), novo); diz('dados.js atualizado.'); } else diz('Teste concluído. O site não foi alterado.');
  diz(`Tempo: ${Math.round((Date.now() - ini) / 1000)} s`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await principal(); } catch (e) { diz(''); diz('ERRO: ' + e.message); process.exitCode = 1; }
  fs.writeFileSync(arq('rotina/relatorio.txt'), rel.join('\n') + '\n');
}
