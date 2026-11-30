// Índices de capítulo e de papel de cada obrigação da matriz (fatia n76; proposta do n74 §4 e §5, decisão d69: D4 a,
// D5 R2 com a regra de recurso). Calculados no build a partir do cânone PT, que não muda; a conta é a do n73
// (design/cobertura-detalhe/scripts/01-extrair.mjs e 02-medir.py), passada a JS sem mudar as regras.
// - Capítulo direto: o capítulo (010-sbd-manual/NN-…) do ficheiro de uma resposta `requisito`, `us` ou `pagina`. O de um
//   requisito é o do catálogo onde está: o Cap. 02 recebe os requisitos aplicacionais (n73 §4.1).
// - Capítulo via política: os capítulos cujo policies-relevantes.md cita uma política da resposta (a conta do plugin
//   politicas), sem os que já são diretos.
// - Papel (R2 com recurso): os papéis canónicos das user stories da obrigação (as da matriz, `tipo: us`, e as que citam um
//   dos seus requisitos pelo id; voz e responsáveis do SDLC, como no Mapa do ciclo de vida); só se não há nenhuma, o
//   «Responsável típico» do catálogo do prefixo do requisito (mapeamento de catálogos do Cap. 02). O caminho por
//   políticas não conta.
// - Nomes: o do capítulo é o da sidebar (sidebars-sbd-toe.ts; no EN, a tradução em i18n/en/…/current.json); o do papel
//   é o de _roles.yaml.
// Uma resposta `us` sem par no índice das histórias, ou um prefixo de requisito sem «Responsável típico», faz falhar o build.
import fs from 'node:fs';
import path from 'node:path';
import {capitulos, parseFile, carregarRoles, criarResolvedor} from '../ciclo-de-vida/extrair.js';
import {lerPoliticas} from '../politicas/index.js';

const TIPOS_PAPEL = new Set(['canonical', 'specialisation', 'composite']);
// id de requisito: prefixo de 2 a 5 maiúsculas (com um segundo segmento opcional, REQ-AGN-003), hífen, 3 dígitos
const RE_REQ = /\b([A-Z]{2,5}(?:-[A-Z]{2,5})?)-(\d{3})\b/g;
const RE_LINHA_REQ = /^\|\s*[`*]*([A-Z]{2,5}(?:-[A-Z]{2,5})?-\d{3})[`*]*\s*\|/;
const RE_CAP = /^010-sbd-manual\/(\d{2})-/;
const HEADING_RE = /^(#{1,6})\s+/;
const FENCE_RE = /^\s*(```|~~~)/;
const CATALOGO_PREFIXOS = '02-requisitos-seguranca/addon/02-lista-requisitos-base.md';

const caches = new Map();

// «07 · CI/CD Seguro» na sidebar: o nome sem o número, PT e EN.
function nomesCapitulos(siteDir) {
  const ts = fs.readFileSync(path.join(siteDir, 'sidebars-sbd-toe.ts'), 'utf8');
  const pt = {};
  for (const m of ts.matchAll(/\{n: '(\d\d)', slug: '[^']+', dir: '[^']+', label: '([^']+)'/g)) pt[m[1]] = m[2];
  const zero = /label: '00 · ([^']+)'/.exec(ts);
  if (zero) pt['00'] = zero[1];
  const tr = JSON.parse(fs.readFileSync(path.join(siteDir, 'i18n/en/docusaurus-plugin-content-docs/current.json'), 'utf8'));
  const en = {};
  for (const n of Object.keys(pt)) {
    const msg = tr[`sidebar.manualAtual.category.cap-${n}`]?.message;
    if (msg) en[n] = msg.replace(/^\d\d · /, '');
  }
  return {pt, en};
}

export function criarIndices(siteDir, regulamentos) {
  if (caches.has(siteDir)) return caches.get(siteDir);
  const docs = path.join(siteDir, 'docs/sbd-toe');
  const PT = path.join(docs, '010-sbd-manual');
  const erros = [];

  const doc = carregarRoles(siteDir, path.join(PT, '00-fundamentos/roles-responsabilidades/_roles.yaml'));
  const resolver = criarResolvedor(doc);
  const canonIds = new Set(doc.roles.map((r) => r.id));
  const exatos = (atomos) => atomos.filter((a) => a.id && TIPOS_PAPEL.has(a.tipo));
  const idsCanon = (atomos) => [...new Set(atomos.flatMap((a) => String(a.id).split('+')).map((id) => id.split(':')[0]).filter((id) => canonIds.has(id)))];

  // os ids de requisito definidos nas tabelas dos catálogos (EX-… são exemplos de instanciação)
  const requisitos = new Set();
  for (const ch of fs.readdirSync(PT).filter((d) => /^\d{2}-/.test(d)).sort()) {
    const addon = path.join(PT, ch, 'addon');
    if (!fs.existsSync(addon)) continue;
    for (const f of fs.readdirSync(addon).filter((x) => x.endsWith('.md')).sort())
      for (const l of fs.readFileSync(path.join(addon, f), 'utf8').split('\n')) {
        const m = RE_LINHA_REQ.exec(l);
        if (m && !m[1].startsWith('EX-')) requisitos.add(m[1]);
      }
  }

  // «Responsável típico» de cada prefixo, na tabela «Mapeamento de catálogos por domínio técnico» do Cap. 02
  const prefixos = {};
  {
    const linhas = fs.readFileSync(path.join(PT, CATALOGO_PREFIXOS), 'utf8').split('\n');
    const ini = linhas.findIndex((l) => l.includes('{#mapeamento-de-catalogos}'));
    if (ini < 0) erros.push(`${CATALOGO_PREFIXOS}: sem a secção {#mapeamento-de-catalogos}`);
    for (let i = ini + 1; ini >= 0 && i < linhas.length && !/^##\s/.test(linhas[i]); i++) {
      const c = linhas[i].split('|').map((x) => x.trim());
      if (c.length < 7 || !/^\d{2}$/.test(c[1])) continue;
      const papeis = idsCanon(exatos(c[5].split(/,\s*/).flatMap(resolver)));
      for (const [, px] of c[2].matchAll(/`([A-Z]{2,5})`/g)) prefixos[px] = papeis;
    }
  }

  // user stories PT: papéis (voz + responsáveis do SDLC) e os requisitos que o bloco da história cita pelo id
  const usPorAncora = new Map();
  const usPorReq = new Map();
  for (const ch of capitulos(PT)) {
    const ficheiro = path.join(PT, ch, 'aplicacao-lifecycle.md');
    const linhas = fs.readFileSync(ficheiro, 'utf8').split(/\r?\n/);
    const titulos = [];
    let fence = null;
    linhas.forEach((l, i) => {
      const f = l.match(FENCE_RE);
      if (fence) { if (f && l.trim().startsWith(fence)) fence = null; return; }
      if (f) { fence = f[1]; return; }
      const h = l.match(HEADING_RE);
      if (h) titulos.push({i, nivel: h[1].length});
    });
    const cap = ch.slice(0, 2);
    for (const s of parseFile(ficheiro, 'pt', ch)) {
      const ini = s.linha - 1;
      const nivel = titulos.find((t) => t.i === ini)?.nivel ?? 3;
      const fim = titulos.find((t) => t.i > ini && t.nivel <= nivel)?.i ?? linhas.length;
      const corpo = linhas.slice(ini, fim).join('\n');
      const voz = idsCanon(exatos(s.papeis_escritos.flatMap(resolver)));
      const resp = s.sdlc.flatMap((l) => (l.responsavel ? idsCanon(exatos(resolver(l.responsavel))) : []));
      const u = {papeis: [...new Set([...voz, ...resp])]};
      usPorAncora.set(`${cap}|${s.ancora}`, u);
      for (const id of new Set([...corpo.matchAll(RE_REQ)].map((m) => `${m[1]}-${m[2]}`)))
        if (requisitos.has(id)) usPorReq.set(id, [...(usPorReq.get(id) || []), u]);
    }
  }

  // políticas: os capítulos que as citam (no PT; o EN dá os mesmos, n63)
  const citadas = lerPoliticas(siteDir, 'pt');
  const idPolitica = (ficheiro) => {
    const p = path.join(docs, ficheiro);
    if (!fs.existsSync(p)) return null;
    return /^id:\s*(.*)$/m.exec(fs.readFileSync(p, 'utf8'))?.[1]?.trim() || path.basename(ficheiro, '.md').replace(/^\d+_/, '');
  };

  const porObrigacao = {};
  for (const [acto, reg] of Object.entries(regulamentos)) {
    for (const it of reg.itens) {
      const cd = new Set();
      const cp = new Set();
      const us = new Set();
      const cat = new Set();
      for (const r of it.resposta || []) {
        const m = RE_CAP.exec(r.ficheiro || '');
        if (['requisito', 'us', 'pagina'].includes(r.tipo) && m) cd.add(m[1]);
        if (r.tipo === 'requisito') {
          for (const u of usPorReq.get(r.alvo) || []) u.papeis.forEach((p) => us.add(p));
          const px = prefixos[r.alvo.split('-')[0]];
          if (px) px.forEach((p) => cat.add(p));
          else erros.push(`_matriz/${reg.ficheiro}: ${it.id} → ${r.alvo}: prefixo sem «Responsável típico» em ${CATALOGO_PREFIXOS}`);
        } else if (r.tipo === 'us') {
          const u = m && usPorAncora.get(`${m[1]}|${r.ancora}`);
          if (!u) erros.push(`_matriz/${reg.ficheiro}: ${it.id} → user story ${r.alvo || ''} #${r.ancora}: sem par no índice das histórias`);
          else u.papeis.forEach((p) => us.add(p));
        } else if (r.tipo === 'politica') {
          const id = idPolitica(r.ficheiro);
          for (const c of citadas[id]?.capitulos || []) cp.add(c);
        }
      }
      // R2 com recurso: a user story prevalece; o catálogo só conta quando não há nenhuma
      const ordem = (s) => doc.roles.map((r) => r.id).filter((id) => s.has(id));
      const p = us.size ? ordem(us) : ordem(cat);
      porObrigacao[it.id] = {
        cd: [...cd].sort(),
        cp: [...cp].filter((c) => !cd.has(c)).sort(),
        ...(p.length ? {p, po: us.size ? 'u' : 'c'} : {}),
      };
    }
  }
  if (erros.length) throw new Error(`Plugin cobertura: ${erros.length} erro(s) nos índices de capítulo e de papel.\n${erros.map((e) => `- ${e}`).join('\n')}`);

  const api = {
    porObrigacao,
    capitulos: nomesCapitulos(siteDir),
    papeis: doc.roles.map((r) => ({id: r.id, nome: r.name})),
  };
  caches.set(siteDir, api);
  return api;
}
