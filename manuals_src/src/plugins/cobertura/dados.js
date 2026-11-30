// Dados da secção #cobertura dos «Requisitos aplicáveis» (fatia n75; proposta do n74 §2 e §6, decisão d69).
// Junta, por regulamento e por língua, o que cada obrigação da matriz precisa para a lista por artigo:
// - a linha fechada (resumo): força, ID, referência, título e as etiquetas da resposta; vai para a página pelo passo
//   rehype (src/plugins/cobertura/rehype.js), no HTML;
// - o corpo da linha aberta: o que a norma pede e como o Manual responde; vai para um JSON estático por regulamento e
//   por língua, que o plugin escreve no build (src/plugins/cobertura/index.js) e o componente só pede quando se abre uma
//   linha (D9 b).
// Fontes, só lidas: as matrizes e o overlay do cross-check, translation/sources/eurlex/obrigacoes/*.json e os textos
// EUR-Lex PT e EN, as páginas do Manual (id do front matter, para as ligações) e o espelho EN (para as citações).
// Cada página só mostra texto na sua língua (D6 E3'): o título curto, o dever, as condições, os prazos e o texto oficial PT
// só entram no PT; no EN entram o título oficial do artigo e o texto EUR-Lex EN nos três níveis da §2.5.
// Fatia n76: o índice de capítulo e de papel de cada obrigação (src/plugins/cobertura/indices.js), para a vista por
// capítulo e o filtro «Sou…», vai noutro JSON por regulamento e por língua, com os nomes dos capítulos (os da sidebar) e
// dos papéis (os de _roles.yaml) que as linhas usam. Não vai para a linha fechada do MDX: a cache do webpack não sabe
// que a página depende das user stories, e uma história alterada deixava o índice antigo no build seguinte.
// Se o esquema das obrigações mudar (um campo em falta, uma obrigação da matriz sem registo, uma resposta de tipo
// desconhecido ou com um ficheiro que não existe), o build falha com a lista dos erros.
import fs from 'node:fs';
import path from 'node:path';
import {createRequire} from 'node:module';
import {criarEurlex, analisar, recorteCasa, trechos, compacto, texto as textoDe} from './eurlex.js';
import {criarIndices} from './indices.js';

export const FORCAS = ['cobre', 'parcial', 'apoia_evidencia', 'lacuna', 'fora_de_ambito'];
const XC = '002-cross-check-normativo';
// os seis atos das páginas; nos delegados e de execução, o rótulo do nível (b) diz qual é
const ACTOS_BASE = new Set(['32022R2554', '32022L2555', '32024R2847', '32024R1689', '32016R0679', '32019R0881']);
// 2.º nível da lista: só no anexo do Reg. de Execução 2024/2690 (NIS2), 159 linhas, por ponto de 1.º nível (§2.6)
const SEGUNDO_NIVEL = new Set(['32024R2690']);
const TIPOS_RESPOSTA = ['requisito', 'politica', 'pagina', 'us', 'acrescento', 'contexto'];
const CAMPOS_OBRIGACAO = ['id', 'acto_fonte', 'referencia', 'titulo_curto', 'texto_oficial_pt', 'dever'];

const caches = new Map();

export function caminhos(siteDir) {
  return {
    xc: path.join(siteDir, 'docs/sbd-toe', XC),
    docs: path.join(siteDir, 'docs/sbd-toe'),
    espelho: path.join(siteDir, 'i18n/en/docusaurus-plugin-content-docs/current'),
    eurlex: path.resolve(siteDir, '../translation/sources/eurlex'),
  };
}

// CELEX → «Reg. (UE) 2022/2554» / «Reg. (EU) 2022/2554» (setor 3, R ou L).
function celexCurto(celex, lg) {
  const m = /^3(\d{4})([RL])(\d{4})$/.exec(celex || '');
  if (!m) return celex;
  const n = `${m[1]}/${Number(m[3])}`;
  if (m[2] === 'L') return (lg === 'pt' ? 'Diretiva (UE) ' : 'Directive (EU) ') + n;
  return (lg === 'pt' ? 'Reg. (UE) ' : 'Reg. (EU) ') + n;
}

// O ato e o artigo (ou o anexo) de uma obrigação, pela referência EN (estruturada em todas as matrizes).
function grupoArtigo(it) {
  const ref = it.referencia.en.replace(/\s*\(Article [^)]*of Directive.*\)$/, '');
  const m = /(Article (\d+[a-z]?)|Annex\s*([IVXL]*))/.exec(ref);
  if (!m) return {celex: it.acto_fonte, tipo: null, num: null, rotulo: ref};
  if (m[2]) return {celex: it.acto_fonte, tipo: 'art', num: m[2]};
  return {celex: it.acto_fonte, tipo: 'anx', num: m[3]};
}

const nomeArtigo = (num, lg) => {
  if (lg === 'en') return `Article ${num}`;
  const m = /^(\d+)([a-z]?)$/.exec(num);
  return m ? `Artigo ${m[1]}.º${m[2] ? `-${m[2].toUpperCase()}` : ''}` : `Artigo ${num}`;
};
const nomeAnexo = (num, lg) => `${lg === 'pt' ? 'Anexo' : 'Annex'} ${num || ''}`.trim();

// Em `referencia.en` há uma (DORA-63) com um parêntese em PT («adita … ao …»): no EN mostra-se sem esse parêntese.
// O cânone não muda (fica no backlog da proposta, §2.5).
const RE_PT_REF = /\s*\([^()]*\b(?:adita|altera|ao|do|da)\b[^()]*(?:\([^()]*\)[^()]*)*\)/g;
const referencia = (it, lg) => (lg === 'pt' ? it.referencia.pt : it.referencia.en.replace(RE_PT_REF, ''));

// A linha da tabela do catálogo cuja 1.ª coluna é o id (com ou sem `…` ou **…**), como a lê src/plugins/paineis.
const linhaDoCatalogo = (t, id) =>
  !!id && new RegExp(`^\\|\\s*[\`*]*${id.replace(/[-]/g, '\\-')}[\`*]*\\s*\\|`, 'm').test(t);

const capDoFicheiro = (f) => {
  const m = /^010-sbd-manual\/(\d\d)-/.exec(f || '');
  return m ? m[1] : null;
};
const mono = (r) => ['requisito', 'acrescento', 'contexto'].includes(r.tipo);
const rotuloResposta = (r, lg) => (mono(r) ? r.alvo || r.id || '—' : r.rotulo?.[lg] || r.alvo || '—');

// Texto de Markdown reduzido ao que se compara: sem ligações, ênfases nem espaços, em minúsculas.
const normMd = (s) =>
  s.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_`>#|\\]/g, '').replace(/’/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, '').toLowerCase();

export function criarDados(siteDir) {
  if (caches.has(siteDir)) return caches.get(siteDir);
  const yaml = createRequire(path.join(siteDir, 'package.json'))('js-yaml');
  const c = caminhos(siteDir);
  const erros = [];

  if (!fs.existsSync(path.join(c.eurlex, 'obrigacoes'))) {
    throw new Error(`Plugin cobertura: não encontro ${c.eurlex}/obrigacoes (o build tem de ver translation/sources/eurlex ao lado de manuals_src).`);
  }
  const overlay = yaml.load(fs.readFileSync(path.join(c.xc, '_contextos-regulatorios.yaml'), 'utf8'));
  const rondas = Object.fromEntries((overlay?.vocabulario?.rondas || []).map((r) => [r.id, r.nome]));

  // obrigações pelo id, de todos os ficheiros de obrigacoes/
  const obr = {};
  for (const f of fs.readdirSync(path.join(c.eurlex, 'obrigacoes')).filter((x) => x.endsWith('.json') && x !== 'MANIFEST.json').sort()) {
    let d;
    try { d = JSON.parse(fs.readFileSync(path.join(c.eurlex, 'obrigacoes', f), 'utf8')); } catch (e) { erros.push(`obrigacoes/${f}: não é JSON (${e.message})`); continue; }
    if (!Array.isArray(d?.obrigacoes)) { erros.push(`obrigacoes/${f}: falta a lista «obrigacoes»`); continue; }
    for (const o of d.obrigacoes) {
      const falta = CAMPOS_OBRIGACAO.filter((k) => typeof o?.[k] !== 'string' || !o[k]);
      if (falta.length) erros.push(`obrigacoes/${f}: ${o?.id || '(sem id)'} sem ${falta.join(', ')}`);
      for (const k of ['condicoes', 'prazos']) if (o?.[k] != null && typeof o[k] !== 'string') erros.push(`obrigacoes/${f}: ${o.id}: «${k}» não é texto`);
      if (o?.id) obr[o.id] = o;
    }
  }

  const eur = criarEurlex(c.eurlex);
  const textos = new Map();
  const lerTexto = (p) => {
    if (!textos.has(p)) textos.set(p, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
    return textos.get(p);
  };
  const idFrontMatter = (t) => /^id:\s*(\S+)\s*$/m.exec(t.split('\n---', 1)[0])?.[1];

  // As ligações da coluna «Forma», como as do gerador (scripts/reg_context_lib.py, _link_policy e _link_page): o
  // Docusaurus tira os prefixos numéricos do caminho e o último segmento é o id do front matter. Sem /en: o <Link> põe-no.
  function url(r, matriz, onde) {
    if (r.tipo === 'acrescento' || r.tipo === 'contexto') {
      const nome = matriz.acto === 'csa' ? 'cobertura' : 'requisitos-aplicaveis';
      return `/sbd-toe/cross-check-normativo/${matriz.pasta}/${nome}${r.tipo === 'acrescento' ? '#acrescentos' : ''}`;
    }
    const t = lerTexto(path.join(c.docs, r.ficheiro || ''));
    if (!r.ficheiro || t == null) { erros.push(`${onde}: resposta ${r.tipo} com o ficheiro «${r.ficheiro}», que não existe`); return null; }
    const id = idFrontMatter(t);
    if (r.tipo === 'politica') {
      const slug = id || path.basename(r.ficheiro, '.md').replace(/^\d+_/, '');
      return `/sbd-toe/assets/policies/${slug}#${r.ancora}`;
    }
    const partes = path.dirname(r.ficheiro).split('/').map((x) => x.replace(/^\d+[-_]/, ''));
    const ultimo = id || path.basename(r.ficheiro).replace(/\.mdx?$/, '').replace(/^\d+[-_]/, '');
    // fatia n77 (D8 b): um requisito liga à sua linha do catálogo (#req-<id>, que o plugin paineis põe em cada linha),
    // se o ficheiro a tiver; senão, à secção que a matriz indica
    const ancora = r.tipo === 'requisito' && linhaDoCatalogo(t, r.alvo) ? `req-${r.alvo.toLowerCase()}` : r.ancora;
    return `/sbd-toe/${[...partes, ultimo].join('/')}${ancora ? `#${ancora}` : ''}`;
  }

  // A citação na língua da página, só se a frase está no ficheiro dessa língua (o espelho EN no EN).
  const norm = new Map();
  function citacao(r, lg) {
    const cit = r.citacao?.[lg];
    if (!cit || !r.ficheiro) return cit || null;
    const p = path.join(lg === 'pt' ? c.docs : c.espelho, r.ficheiro);
    if (!norm.has(p)) norm.set(p, normMd(lerTexto(p) || ''));
    return norm.get(p).includes(normMd(cit)) ? cit : null;
  }

  // Texto oficial EN (sic EUR-Lex) em três níveis (§2.5): 'a' a alínea que casa; 'b' a unidade inteira mais pequena
  // (alínea, número, artigo; ponto ou parte de anexo) cujo recorte PT contém o `texto_oficial_pt`; 'c' só a ligação.
  function textoEn(it, o) {
    const a = recorteCasa(eur, it.acto_fonte, it.referencia.en, o.texto_oficial_pt);
    if (a) return {n: 'a', t: a};
    const celex = it.acto_fonte;
    const d = analisar(it.referencia.en);
    const art = (ch) => ({tipo: 'art', chave: ch, numeros: ['lista', []], alineas: ['lista', []], sub: null});
    const cands = [];
    if (d?.tipo === 'art') {
      if (d.alineas[1].length) cands.push(['alinea', {...d, sub: null}]);
      if (d.numeros[1].length) cands.push(['par', {...d, alineas: ['lista', []], sub: null}]);
      cands.push(['art', art(d.chave)]);
    } else if (d?.tipo === 'anx') {
      if (d.pontos[1].length) cands.push(['ponto', {...d, alineaPonto: null}]);
      if (d.parte) cands.push(['parte', {...d, pontos: ['lista', []], alineaPonto: null}]);
    } else {
      // vários sítios: o primeiro artigo, só se o recorte PT prova que contém todo o texto_oficial_pt
      const m = /^(?:(?:Commission )?(?:Delegated|Implementing) Regulation \(EU\) \d+\/\d+,\s*)?Article (\d+[a-z]?)\b/.exec(it.referencia.en);
      if (m) cands.push(['art', art(m[1])]);
    }
    for (const [k, dd] of cands) {
      const pt = eur.recortar(celex, 'PT', dd);
      if (pt?.partes.length && contem(pt.partes, o.texto_oficial_pt)) {
        const en = eur.recortar(celex, 'EN', dd);
        if (en?.partes.length) return {n: 'b', t: textoDe(en.partes), rot: rotuloUnidade(k, dd, celex)};
      }
    }
    return {n: 'c'};
  }

  const regulamentos = {};
  const ficheiros = fs.readdirSync(path.join(c.xc, '_matriz')).filter((f) => f.endsWith('.yaml')).sort();
  for (const f of ficheiros) {
    const m = yaml.load(fs.readFileSync(path.join(c.xc, '_matriz', f), 'utf8'));
    if (!Array.isArray(m?.itens)) continue; // o esquema da matriz é verificado em index.js (lerCobertura)
    const itens = m.itens.filter((it) => !it.retirado);
    for (const it of itens) {
      const onde = `_matriz/${f}: ${it.id}`;
      if (!obr[it.id]) erros.push(`${onde}: sem registo em translation/sources/eurlex/obrigacoes/`);
      if (typeof it.referencia?.pt !== 'string' || typeof it.referencia?.en !== 'string') erros.push(`${onde}: «referencia» sem pt e en`);
      if (typeof it.acto_fonte !== 'string') erros.push(`${onde}: sem «acto_fonte»`);
      for (const r of it.resposta || []) if (!TIPOS_RESPOSTA.includes(r?.tipo)) erros.push(`${onde}: resposta de tipo «${r?.tipo}» desconhecido`);
      if (it.forca === 'fora_de_ambito' && !it.razao_fora_de_ambito?.pt) erros.push(`${onde}: fora de âmbito sem «razao_fora_de_ambito»`);
    }
    regulamentos[m.acto] = {matriz: m, itens, ficheiro: f};
  }
  if (erros.length) throw new Error(`Plugin cobertura: ${erros.length} erro(s) nas obrigações do cross-check (o esquema mudou?).\n${erros.map((e) => `- ${e}`).join('\n')}`);

  // ---------------------------------------------------------------- linha fechada (vai para o HTML)

  function titulo(it, o, lg) {
    if (lg === 'pt') return o.titulo_curto;
    const g = grupoArtigo(it);
    if (g.tipo === 'art') return eur.tituloArtigo(g.celex, g.num, 'EN');
    if (g.tipo === 'anx') return eur.tituloAnexo(g.celex, g.num, 'EN');
    return '';
  }

  const resumos = new Map();
  function resumo(acto, lg) {
    const k = `${acto}|${lg}`;
    if (resumos.has(k)) return resumos.get(k);
    const reg = regulamentos[acto];
    if (!reg) return null;
    const contagem = Object.fromEntries(FORCAS.map((x) => [x, 0]));
    const grupos = [];
    const porChave = new Map();
    for (const it of reg.itens) {
      contagem[it.forca] += 1;
      const o = obr[it.id];
      const linha = {
        id: it.id,
        f: it.forca,
        ref: referencia(it, lg),
        tit: titulo(it, o, lg),
        // uma etiqueta por resposta: o rótulo, `m` se é um ID (em mono) e, num requisito, `c` o capítulo do catálogo
        forma: (it.resposta || []).map((r) => {
          const cap = r.tipo === 'requisito' ? capDoFicheiro(r.ficheiro) : null;
          return {l: rotuloResposta(r, lg), ...(mono(r) ? {m: 1} : {}), ...(cap ? {c: cap} : {})};
        }),
      };
      const g = grupoArtigo(it);
      const chave = [g.celex, g.tipo, g.num ?? g.rotulo].join('|');
      let grupo = porChave.get(chave);
      if (!grupo) {
        grupo = {
          k: chave,
          ato: celexCurto(g.celex, lg),
          nome: g.tipo === 'art' ? nomeArtigo(g.num, lg) : g.tipo === 'anx' ? nomeAnexo(g.num, lg) : referencia(it, lg),
          tit: g.tipo === 'art' ? eur.tituloArtigo(g.celex, g.num, lg.toUpperCase()) : g.tipo === 'anx' ? eur.tituloAnexo(g.celex, g.num, lg.toUpperCase()) : '',
          linhas: [],
        };
        porChave.set(chave, grupo);
        grupos.push(grupo);
      }
      if (g.tipo === 'anx' && SEGUNDO_NIVEL.has(g.celex)) {
        const p = /points? (\d+)/.exec(it.referencia.en)?.[1] || '—';
        grupo.sub = grupo.sub || [];
        let sub = grupo.sub.find((s) => s.p === p);
        if (!sub) {
          sub = {p, k: `${chave}|${p}`, nome: `${lg === 'pt' ? 'Ponto' : 'Point'} ${p}`, tit: eur.tituloPontoAnexo(g.celex, g.num, p, lg.toUpperCase()), linhas: []};
          grupo.sub.push(sub);
        }
        sub.linhas.push(linha);
      } else grupo.linhas.push(linha);
    }
    for (const g of grupos) {
      if (g.sub) {
        g.sub.sort((a, b) => Number(a.p) - Number(b.p) || a.p.localeCompare(b.p));
        g.sub.forEach((s) => delete s.p);
        if (!g.linhas.length) delete g.linhas;
      }
    }
    const r = {acto, total: reg.itens.length, contagem, excluidas: (reg.matriz.excluidas || []).length, grupos};
    resumos.set(k, r);
    return r;
  }

  // ---------------------------------------------------------------- linha aberta (vai para o JSON do regulamento)

  function corpos(acto, lg) {
    const reg = regulamentos[acto];
    if (!reg) return null;
    const out = {};
    for (const it of reg.itens) {
      const o = obr[it.id];
      const b = {};
      if (lg === 'pt') {
        b.dever = o.dever;
        if (o.condicoes?.trim()) b.cond = o.condicoes;
        if (o.prazos?.trim()) b.praz = o.prazos;
        b.tx = {n: 'pt', t: o.texto_oficial_pt};
      } else b.tx = textoEn(it, o);
      b.eur = it.acto_fonte.split(';')[0].trim();
      b.resp = (it.resposta || []).map((r) => {
        const q = citacao(r, lg);
        return {
          u: url(r, reg.matriz, `_matriz/${reg.ficheiro}: ${it.id}`),
          l: rotuloResposta(r, lg),
          ...(mono(r) ? {m: 1} : {}),
          ...(capDoFicheiro(r.ficheiro) ? {c: capDoFicheiro(r.ficheiro)} : {}),
          ...(q ? {q} : {s: r.citacao?.[lg] ? 'espelho' : 'acrescento'}),
        };
      });
      if (['parcial', 'lacuna'].includes(it.forca) && it.falta?.[lg]) {
        b.falta = it.falta[lg];
        const ronda = it.pendente?.ronda;
        if (ronda) b.ronda = rondas[ronda]?.[lg] || ronda;
      }
      if (it.nota?.[lg] && it.forca !== 'fora_de_ambito') b.nota = it.nota[lg];
      if (it.forca === 'fora_de_ambito') b.fora = it.razao_fora_de_ambito?.[lg] || '—';
      out[it.id] = b;
    }
    if (erros.length) throw new Error(`Plugin cobertura: ${erros.length} erro(s) nas respostas da matriz ${acto}.\n${erros.map((e) => `- ${e}`).join('\n')}`);
    return out;
  }

  // ---------------------------------------------------------------- índice de capítulo e de papel (fatia n76)

  // {cap: {NN: nome}, pap: [{id, nome}], l: {id: {cd, cp, p?, po?}}}: cd os capítulos diretos, cp os que só chegam
  // por uma política, p os papéis (R2 com recurso) e po a origem ('u' user story, 'c' catálogo do requisito)
  function indice(acto, lg) {
    const reg = regulamentos[acto];
    if (!reg) return null;
    const ix = criarIndices(siteDir, regulamentos);
    const l = Object.fromEntries(reg.itens.map((it) => [it.id, ix.porObrigacao[it.id]]));
    const caps = new Set(Object.values(l).flatMap((x) => [...x.cd, ...x.cp]));
    const cap = {};
    for (const n of [...caps].sort()) {
      cap[n] = ix.capitulos[lg][n];
      if (!cap[n]) throw new Error(`Plugin cobertura: o capítulo ${n} não tem nome ${lg.toUpperCase()} na sidebar (sidebars-sbd-toe.ts; no EN, i18n/en/docusaurus-plugin-content-docs/current.json)`);
    }
    const comPapel = new Set(Object.values(l).flatMap((x) => x.p || []));
    const pap = ix.papeis.filter((p) => comPapel.has(p.id)).map((p) => ({id: p.id, nome: p.nome[lg]}));
    return {cap, pap, l};
  }

  const api = {actos: Object.keys(regulamentos), regulamentos, resumo, corpos, indice, pastaDe: (acto) => regulamentos[acto]?.matriz.pasta};
  caches.set(siteDir, api);
  return api;
}

// Prova do n73: os trechos de `texto_oficial_pt` estão no recorte PT deste endereço (com ou sem proémio).

function contem(partes, textoPt) {
  const fr = trechos(textoPt).map(compacto);
  return [true, false].some((cp) => {
    const tc = compacto(textoDe(partes, cp));
    return fr.every((t) => tc.includes(t));
  });
}

// Rótulo EN do que se mostra quando o recorte é maior do que a obrigação (nível b).
function rotuloUnidade(k, d, celex) {
  const nums = d.numeros?.[1] || [];
  const sufixo = ACTOS_BASE.has(celex) ? '' : ` of ${celexCurto(celex, 'en')}`;
  const anexo = d.chave ? `Annex ${d.chave}` : 'the Annex';
  if (k === 'alinea') {
    const par = nums.length === 1 ? `(${nums[0]})` : '';
    const al = d.alineas[1];
    return `Full point${al.length > 1 ? 's' : ''} ${al.map((x) => `(${x})`).join(', ')} of Article ${d.chave}${par}${sufixo}`;
  }
  if (k === 'par') return `Full paragraph${nums.length > 1 ? 's' : ''} ${nums.join(', ')} of Article ${d.chave}${sufixo}`;
  if (k === 'art') return `Full Article ${d.chave}${sufixo}`;
  if (k === 'ponto') return `Full point ${d.pontos[1].join(', ')} of ${anexo}${sufixo}`;
  return `Full Part ${d.parte} of ${anexo}${sufixo}`;
}
