// Recorte estrutural do texto oficial EUR-Lex (PT e EN) pelo artigo, número e alínea de uma obrigação (fatia n75).
// É o método do n73 (design/cobertura-detalhe/scripts/recorte.py), passado a JavaScript sem mudar as regras, para o
// plugin cobertura o correr no build. Só lê translation/sources/eurlex/. A referência estrutural vem de `referencia.en`
// da matriz («Article 5(2), point (a)», «Annex I, Part I, point 2(a)», …); o mesmo endereço recorta-se no texto PT e
// no EN. O recorte PT serve de prova: se os trechos de `texto_oficial_pt` não estão no recorte PT, o endereço não chega
// e o EN recortado pelo mesmo endereço não é o mesmo texto.
import fs from 'node:fs';
import path from 'node:path';

// atos cujas obrigações foram recortadas da versão consolidada (MANIFEST de obrigacoes/ e `acto_fonte` do JSON)
const CONSOLIDADO = {
  '32024R1689': 'secondary/02024R1689-20260727',
  '32019R0881': 'secondary/02019R0881-20250204',
  '32024R0482': 'secondary/02024R0482-20251229',
};
const ROMANOS = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x', 'xi', 'xii', 'xiii', 'xiv', 'xv'];
const RE_MARCA = /^▼\w*$/;
const RE_PARA = /^(\d+)(?:([a-z])|-([A-Z]))?\.(\s|$)/; // «1a.» (EN) e «1-A.» (PT consolidado)
export const RE_PARTE = /^(?:Part|PART|Parte|PARTE)\s+([IVX]+)\b/;
const RE_ANEXO = /^(?:ANNEX|ANEXO)(?:\s+([IVXL]+))?\s*$/;
export const RE_PONTO_ANEXO = /^\(?(\d+(?:\.\d+)*)[.)]?(\s|$)/;
const RE_ROT_ALINEA = /^\(?[a-z]{1,4}\)(\s|$)/;
const LIMIAR_RECORTE = 1.25; // recorte PT até 25 % maior que o texto oficial PT: o EN pelo mesmo endereço é o mesmo texto

const primeiro = (de, ate, f) => {
  for (let j = de; j < ate; j += 1) if (f(j)) return j;
  return ate;
};
const tamanho = (s) => Array.from(s).length; // como o len() do Python: em pontos de código

export function criarEurlex(pasta) {
  const cache = new Map();
  const ficheiros = new Map();
  const ler = (p) => {
    if (!ficheiros.has(p)) ficheiros.set(p, fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null);
    return ficheiros.get(p);
  };
  const json = new Map();
  const lerJson = (p) => {
    if (!json.has(p)) {
      const t = ler(p);
      json.set(p, t == null ? null : JSON.parse(t));
    }
    return json.get(p);
  };

  function base(celex) {
    if (CONSOLIDADO[celex]) return path.join(pasta, CONSOLIDADO[celex]);
    for (const d of ['', 'secondary/']) {
      const p = path.join(pasta, d + celex);
      if (fs.existsSync(`${p}-PT.txt`)) return p;
    }
    return null;
  }

  const linhas = (texto) =>
    texto.split('\n').map((l) => l.replace(/\s+/g, ' ').trim()).filter((l) => l && !RE_MARCA.test(l));

  // Linhas do artigo (articles.json) ou do anexo (.txt). null se a fonte não o tiver.
  function contentor(celex, lingua, tipo, chave) {
    const b = base(celex);
    if (!b) return null;
    const k = [b, lingua, tipo, chave].join('|');
    if (cache.has(k)) return cache.get(k);
    let res = null;
    if (tipo === 'art') {
      const art = lerJson(`${b}-${lingua}.articles.json`);
      if (art && Object.hasOwn(art, chave)) res = linhas(art[chave]);
    } else {
      const t = ler(`${b}-${lingua}.txt`);
      if (t != null) {
        const ls = linhas(t);
        const ini = [];
        ls.forEach((l, i) => {
          const m = RE_ANEXO.exec(l);
          if (m && (m[1] || '') === chave) ini.push(i);
        });
        if (ini.length >= 1) {
          const i = ini.length > 1 && chave === '' ? ini[ini.length - 1] : ini[0];
          const fim = primeiro(i + 1, ls.length, (j) => RE_ANEXO.test(ls[j]));
          res = ls.slice(i, fim);
        }
      }
    }
    cache.set(k, res);
    return res;
  }

  // O título oficial de um artigo: a segunda linha do artigo em articles.json, se não for já o n.º 1.
  function tituloArtigo(celex, num, lingua) {
    const b = base(celex);
    if (!b || !num) return '';
    const art = lerJson(`${b}-${lingua}.articles.json`) || {};
    const ls = String(art[num] || '').split('\n').map((x) => x.trim()).filter(Boolean);
    return ls.length > 1 && !/^\d+\./.test(ls[1]) ? ls[1] : '';
  }

  // O título de um anexo: a linha a seguir a «ANNEX …»/«ANEXO …», se não for já uma parte ou um ponto.
  function tituloAnexo(celex, num, lingua) {
    const ls = contentor(celex, lingua, 'anx', num || '') || [];
    return ls.length > 1 && !(RE_PARTE.test(ls[1]) || RE_PONTO_ANEXO.test(ls[1]) || /^(?:PART|PARTE|Class|Classe)\b/.test(ls[1])) ? ls[1] : '';
  }

  // O título de um ponto de 1.º nível de um anexo («1. Policy on the security of …»).
  function tituloPontoAnexo(celex, num, ponto, lingua) {
    const ls = contentor(celex, lingua, 'anx', num || '') || [];
    const l = ls.find((x) => x.startsWith(`${ponto}. `) && !/^\d+\.\d/.test(x));
    return l ? l.slice(ponto.length + 2) : '';
  }

  return {base, contentor, tituloArtigo, tituloAnexo, tituloPontoAnexo, recortar: (celex, lingua, d) => recortar(contentor, celex, lingua, d)};
}

// ---------- rótulos ----------

function eRotuloAlinea(l, x, lingua) {
  // EN «(a)»; PT «a)», mas as versões consolidadas PT usam também «(a)»
  if (l === `(${x})` || l.startsWith(`(${x}) `)) return true;
  return lingua === 'PT' && (l === `${x})` || l.startsWith(`${x}) `));
}

function eRotuloPonto(l, p, lingua) {
  return l === `${p}.` || l.startsWith(`${p}. `) || l === `(${p})` || l.startsWith(`(${p}) `) ||
    (lingua === 'PT' && (l === `${p})` || l.startsWith(`${p}) `)));
}

const letraSeguinte = (x) => String.fromCharCode(x.charCodeAt(x.length - 1) + 1);

function seguinteLetra(x) {
  const i = ROMANOS.indexOf(x);
  if (i >= 0 && i + 1 < ROMANOS.length) return [ROMANOS[i + 1], x.length === 1 ? letraSeguinte(x) : null];
  return x.length === 1 ? [letraSeguinte(x)] : [];
}

const num = (s) => {
  const m = /^(\d+)/.exec(s);
  return m ? Number(m[1]) : -1;
};
const rotNum = (m) => m[1] + (m[2] || (m[3] || '').toLowerCase());

// Número «n.» de um artigo. Devolve [ini, fim, contagem].
function numero(ls, lo, hi, n) {
  const idx = [];
  for (let i = lo; i < hi; i += 1) {
    const m = RE_PARA.exec(ls[i]);
    if (m && rotNum(m) === n) idx.push(i);
  }
  if (!idx.length) return null;
  const i = idx[0];
  const fim = primeiro(i + 1, hi, (j) => {
    const m = RE_PARA.exec(ls[j]);
    return m && rotNum(m) !== n && num(m[1]) >= num(n);
  });
  return [i, fim, idx.length];
}

function alinea(ls, lo, hi, x, lingua, rom = false) {
  const idx = [];
  for (let i = lo; i < hi; i += 1) if (eRotuloAlinea(ls[i], x, lingua)) idx.push(i);
  if (!idx.length) return null;
  let i = idx[0];
  if (!rom && x.length === 1 && x !== 'a' && idx.length > 1) {
    // «(i)» letra ou romano: fica a ocorrência que vem depois da alínea anterior
    const ant = alinea(ls, lo, hi, String.fromCharCode(x.charCodeAt(0) - 1), lingua);
    if (ant) i = idx.find((j) => j > ant[0]) ?? i;
  }
  let seg = seguinteLetra(x).filter(Boolean);
  if (rom) seg = ROMANOS.slice(0, -1).includes(x) ? [ROMANOS[ROMANOS.indexOf(x) + 1]] : [];
  const fim = primeiro(i + 1, hi, (j) => seg.some((s) => eRotuloAlinea(ls[j], s, lingua)));
  return [i, fim, idx.length];
}

function pontoAnexo(ls, lo, hi, p, lingua) {
  const idx = [];
  for (let i = lo; i < hi; i += 1) if (eRotuloPonto(ls[i], p, lingua)) idx.push(i);
  if (!idx.length) return null;
  const i = idx[0];
  const pontos = (s) => (s.match(/\./g) || []).length;
  const irmao = (l) => {
    const m = RE_PONTO_ANEXO.exec(l);
    if (!m || (l.startsWith(`${p}.`) && m[1] !== p && m[1].startsWith(`${p}.`))) return false;
    const q = m[1];
    return q !== p && !q.startsWith(`${p}.`) && pontos(q) <= pontos(p);
  };
  const fim = primeiro(i + 1, hi, (j) => irmao(ls[j]));
  return [i, fim, idx.length];
}

function parte(ls, lo, hi, r) {
  const idx = [];
  for (let i = lo; i < hi; i += 1) {
    const m = RE_PARTE.exec(ls[i]);
    if (m && m[1] === r) idx.push(i);
  }
  if (!idx.length) return null;
  const i = idx[0];
  const fim = primeiro(i + 1, hi, (j) => RE_PARTE.test(ls[j]));
  return [i, fim, idx.length];
}

// ---------- referência ----------

// «(a) to (e)», «(a) and (b)», «(c), (e) and (i)» → [modo, [rótulos]].
function lista(s) {
  const labs = [...s.matchAll(/\(([\da-z]+(?:-[A-Z])?)\)|(\d+(?:\.\d+)*)/g)].map((m) => m[1] || m[2]);
  const modo = /\bto\b|[–-]/.test(s) && labs.length === 2 ? 'intervalo' : 'lista';
  return [modo, labs];
}

// Endereço estrutural de `referencia.en`, ou null.
export function analisar(refEn) {
  let r = refEn.replace(/\s*\(Article [^()]*(?:\([^()]*\)[^()]*)*of Directive \(EU\) \d+\/\d+\)$/, '');
  r = r.replace(/^(?:Commission )?(?:Delegated|Implementing) Regulation \(EU\) \d+\/\d+,\s*/, '');
  r = r.replace(/\s*\((?:replaced|amended|deleted|new|inserted)\)/g, '');
  if (r.includes(';') || (r.match(/\bArticles?\b/g) || []).length > 1 || r.includes('Annexes')) return null; // vários sítios
  let m = /^Article (\d+[a-z]?)(.*)$/.exec(r);
  if (m) {
    const d = {tipo: 'art', chave: m[1]};
    let resto = m[2];
    const mp = /^((?:\(\d+[a-z]?\)(?:\s*(?:,|and|to)\s*)?)+)/.exec(resto);
    d.numeros = mp ? lista(mp[1]) : ['lista', []];
    if (mp) resto = resto.slice(mp[0].length);
    const ma = /points? ((?:\([a-z]+(?:-[A-Z])?\)(?:\s*(?:,|and|to)\s*)?)+)/.exec(resto);
    d.alineas = ['lista', []];
    d.sub = null;
    if (ma) {
      const s = ma[1].trim();
      const mm = /^\(([a-z]+(?:-[A-Z])?)\)\(([ivx]+)\)$/.exec(s);
      if (mm) {
        d.alineas = ['lista', [mm[1]]];
        d.sub = mm[2];
      } else d.alineas = lista(s);
      if (d.alineas[1].some((a) => a.includes('-'))) return null; // alínea inserida por alteração (b-A, b-B)
    } else if (/\bpoint/.test(resto)) return null; // referência não estruturada
    return d;
  }
  m = /^Annex\s*([IVXL]*)(.*)$/.exec(r);
  if (m) {
    const d = {tipo: 'anx', chave: m[1]};
    const resto = m[2];
    const mpt = /Part ([IVX]+)/.exec(resto);
    d.parte = mpt ? mpt[1] : null;
    if (/Section|point [IVX]+\./.test(resto)) return null; // secção ou ponto romano de anexo
    const mpo = /points? ([\d.]+(?:\([a-z]\))?(?:\s*(?:,|and|-|–)\s*[\d.]+)*)/.exec(resto);
    d.pontos = ['lista', []];
    d.alineaPonto = null;
    if (mpo) {
      const s = mpo[1];
      const ml = /^([\d.]+)\(([a-z])\)$/.exec(s);
      if (ml) {
        d.pontos = ['lista', [ml[1]]];
        d.alineaPonto = ml[2];
      } else {
        d.pontos = [/[–-]/.test(s) ? 'intervalo' : 'lista', s.match(/\d+(?:\.\d+)*/g) || []];
        if (d.pontos[0] === 'intervalo' && d.pontos[1].length !== 2) return null;
      }
    }
    return d;
  }
  return null;
}

// Recorta uma lista ou um intervalo de unidades irmãs. Devolve [blocos [[i, fim]], contagem máx.] ou null.
function uniao(ls, lo, hi, [modo, labs], fn) {
  if (!labs.length) return [[[lo, hi]], 1];
  const res = [];
  for (const lab of labs) {
    const u = fn(ls, lo, hi, lab);
    if (!u) return null;
    res.push(u);
  }
  const max = Math.max(...res.map((u) => u[2]));
  if (modo === 'intervalo') return [[[res[0][0], res[res.length - 1][1]]], max];
  return [res.map((u) => [u[0], u[1]]), max];
}

// Proémio: as linhas do pai antes da primeira unidade-filha (no máximo até `i`).
function intro(ls, lo, i, rotulo = RE_ROT_ALINEA) {
  const fim = primeiro(lo + 1, i, (j) => rotulo.test(ls[j]));
  return ls.slice(lo, fim);
}

// Devolve {partes, mult} ou null.
function recortar(contentor, celex, lingua, d) {
  const ls = contentor(celex, lingua, d.tipo, d.chave);
  if (ls == null) return null;
  const lo = 1;
  const hi = ls.length;
  let mult = 1;
  const partes = [];
  if (d.tipo === 'art') {
    const u = uniao(ls, lo, hi, d.numeros, numero);
    if (!u) return null;
    const [blocos, c] = u;
    mult = Math.max(mult, c);
    for (const [a, b] of blocos) {
      if (d.alineas[1].length) {
        const v = uniao(ls, a, b, d.alineas, (L, x, y, lab) => alinea(L, x, y, lab, lingua));
        if (!v) return null;
        const [bl2, c2] = v;
        mult = Math.max(mult, c2);
        const pro = intro(ls, a, bl2[0][0]);
        const corpo = [];
        for (const [x, y] of bl2) {
          if (d.sub) {
            const s = alinea(ls, x, y, d.sub, lingua, true);
            if (!s) return null;
            corpo.push(...intro(ls, x, s[0]), ...ls.slice(s[0], s[1]));
          } else corpo.push(...ls.slice(x, y));
        }
        partes.push([pro, corpo]);
      } else partes.push([[], ls.slice(a, b)]);
    }
  } else {
    let a = lo;
    let b = hi;
    if (d.parte) {
      const p = parte(ls, a, b, d.parte);
      if (!p) return null;
      [a, b] = p;
    }
    const fn = (L, x, y, lab) => pontoAnexo(L, x, y, lab, lingua);
    let proAnexo = d.pontos[1].length ? intro(ls, a, b, RE_PONTO_ANEXO) : [];
    const p0 = d.pontos[1][0];
    const pai = p0 && p0.includes('.') ? p0.slice(0, p0.lastIndexOf('.')) : null;
    if (pai) {
      const pp = pontoAnexo(ls, a, b, pai, lingua);
      if (pp) proAnexo = proAnexo.concat(intro(ls, pp[0], pp[1], RE_PONTO_ANEXO));
    }
    const u = uniao(ls, a, b, d.pontos, fn);
    if (!u) return null;
    const [blocos, c] = u;
    mult = Math.max(mult, c);
    if (proAnexo.length) partes.push([proAnexo, []]);
    for (const [x, y] of blocos) {
      if (d.alineaPonto) {
        const s = alinea(ls, x, y, d.alineaPonto, lingua);
        if (!s) return null;
        partes.push([intro(ls, x, s[0]), ls.slice(s[0], s[1])]);
      } else partes.push([[], ls.slice(x, y)]);
    }
  }
  return {partes, mult};
}

export function compacto(s) {
  return s.replace(/▼\w*/g, '').replace(/º/g, 'o').replace(/ª/g, 'a').replace(/\s+/g, '');
}

export function trechos(textoPt) {
  const out = [];
  for (const t of textoPt.split(/\s*\[(?:…|\.\.\.)\]\s*/)) {
    // junção proémio + alínea («…condições: b) …»): o rótulo começa um trecho novo
    out.push(...t.split(/(?<=[:;])\s+(?=\(?[a-z]{1,4}\)\s)/));
  }
  return out.filter((t) => compacto(t));
}

export function texto(partes, comProemio = true) {
  const ls = [];
  for (const [pro, corpo] of partes) ls.push(...(comProemio ? pro : []), ...corpo);
  return ls.join('\n');
}

// Os trechos de `texto_oficial_pt` estão todos no recorte (com ou sem proémio)? Devolve o melhor [razão, comProemio]
// (o recorte mais pequeno que os contém), ou null.
export function melhorRecorte(partes, textoPt) {
  const fr = trechos(textoPt).map(compacto);
  const alvo = Math.max(1, tamanho(compacto(textoPt)));
  let melhor = null;
  for (const cp of [false, true]) {
    const tc = compacto(texto(partes, cp));
    if (fr.every((t) => tc.includes(t))) {
      const r = tamanho(tc) / alvo;
      if (melhor == null || r < melhor[0]) melhor = [r, cp];
    }
  }
  return melhor;
}

// Nível (a) do n73: o recorte EN pelo mesmo endereço «casa» quando o recorte PT contém o texto PT, não é mais de 25 %
// maior, o rótulo não se repete no artigo e o EN não é desproporcionado ao PT. Devolve o texto EN, ou null.
export function recorteCasa(eur, celex, refEn, textoPt) {
  const d = analisar(refEn);
  if (!d || celex.includes('; ') || !eur.base(celex)) return null;
  const pt = eur.recortar(celex, 'PT', d);
  if (!pt) return null;
  const melhor = melhorRecorte(pt.partes, textoPt);
  if (!melhor) return null;
  const en = eur.recortar(celex, 'EN', d);
  if (!en) return null;
  const tEn = texto(en.partes, melhor[1]);
  const tPt = texto(pt.partes, melhor[1]);
  const prop = tamanho(compacto(tEn)) / Math.max(1, tamanho(compacto(tPt)));
  if (pt.mult > 1 || prop < 0.6 || prop > 1.6 || melhor[0] > LIMIAR_RECORTE) return null;
  return tEn;
}
