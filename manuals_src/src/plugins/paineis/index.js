// Plugin rehype local dos painéis (n56 «Pimpup», proposta §4.1 e §4.3; fatia n62).
// Corre depois do das secções (src/plugins/seccoes) e, só nas páginas abaixo, põe na árvore os componentes de
// src/components/Paineis (registados em src/theme/MDXComponents), no sítio da página onde a maquete os tem.
// O texto do cânone não muda: entram blocos de interface, e as secções dos capítulos do TL;DR ganham um contentor.
//
// - TL;DR (docs/sbd-toe/tldr.md e src/pages/tldr.md, PT e EN):
//   <FaixaFactos /> logo a seguir ao H1 #tldr-sbdtoe e à citação que o acompanha (M1, P-02);
//   <TipoCapitulo n="NN" /> a seguir a cada H2 #tldr-capNN (o tipo do capítulo no cartão);
//   as secções dos capítulos seguidas num <div class="sl-tldr-capitulos">, a grelha de cartões (P-03);
//   a classe sl-tldr-passos, sl-tldr-pilares e sl-tldr-maturidade na lista a seguir aos H1 #como-usar, #pilares e #maturidade.
// - Entrada do cross-check (002-cross-check-normativo/01-intro.md): <PainelCobertura /> antes da primeira secção (M3, P-09).
// - Introdução de cada regulamento (002-cross-check-normativo/<pasta>/01-intro.md): <FichaRegulamento pasta="…" />
//   logo a seguir ao H1 (o <header> que o Docusaurus lhe põe à volta) (M3, P-08); a ficha não aparece se o plugin cobertura não tiver a matriz dessa pasta.
// - Páginas de papel (00-fundamentos/roles-responsabilidades/<id>.md, menos a intro; fatia n63, M5):
//   <FichaPapel papel="<id>" /> a seguir ao H1 (tira dos 14 capítulos e ligação ao Mapa), e, na secção
//   #atividades-por-capítulo, cada H3 e o que se segue até ao H3 seguinte num <details> com o H3 no <summary> (P-11).
// - Checklists (NN-…/canon/20-checklist-revisao.md; M7, P-12): a tabela «Item | Verificado?» passa a <ol class="sl-ckl">
//   com o texto do item tal como está; a etiqueta de nível sai do parêntese «(L3)», «(L2–L3)», «(L2+)» do próprio item,
//   e a do requisito do «(`DEP-001`)», com ligação à linha do requisito no catálogo onde está definido (#req-<id>, que
//   este plugin põe nas linhas dos catálogos); um id que não esteja num catálogo de addon fica sem ligação;
//   antes da lista, <ChecklistResumo> com as contagens e o botão de imprimir.
// - Políticas (020-assets/policies/NN_policy-….md; M4): <FichaPolitica id="…" /> e <IndiceSeccoes> (P-10, com os H2)
//   a seguir ao H1; na §2, a tabela «Nível | Obrigatoriedade» (EN «Level | Applicability») com as linhas L1, L2 e L3
//   ganha a classe sl-niveis (a faixa P-07, em CSS) e papéis ARIA de tabela; as outras tabelas ficam como estão.
// Leitura longa (fatia n64; proposta §4.3, §4.6, §4.8 a §4.11):
// - Intros dos capítulos 01–14 (010-sbd-manual/NN-…/intro.md; M6): <IndiceSeccoes> (P-10) a seguir ao H1, com os H2
//   sem o emoji e cortados no «:» ou no « (»; a blockquote que é só itálico («> *Sem Threat Modeling…*») ganha a
//   classe sl-pull (P-05); a tabela da secção #-ligações-a-outros-capítulos, e a lista a seguir ao parágrafo
//   «Ligação a outros capítulos:» (EN «Links to other chapters:»), passam a cartões com ligação à intro do capítulo
//   (o cabeçalho da tabela fica por cima, como rótulo).
// - Macro-processos (00-fundamentos/macro-processos.md): em cada secção #mpN-…, a subsecção «Finalidade e invariante»
//   vai para dentro de <FichaMacroProcesso> (com o percurso e a continuidade da tabela-resumo da página) e as outras
//   H3 passam a <details> (P-11), abertos em «Atividades» e «Evidência esperada».
// - Requisitos aplicáveis (002-cross-check-normativo/<pasta>/90-requisitos-aplicaveis.md): cada tabela com as colunas
//   L1, L2 e L3 na 3.ª a 5.ª posição fica dentro de <FiltroRequisitos>, e cada linha leva data-l1/-l2/-l3 com a marca
//   da célula (base ✔, regime ▲, nao —), para o filtro por nível e por marca.
// - FAQ (src/pages/faq.md): em cada secção, cada H3 e o que se segue, até ao H3 seguinte, num <details> (P-11); o 1.º aberto.
// - Licenciamento (src/pages/licenciamento.md): <FichaLicenca /> a seguir ao H1, e a lista a seguir a «Esta licença
//   permite:» em <CondicoesLicenca> com o 1.º item («Pode») e os seguintes («Tem de») em duas listas.
// - Como usar (00-fundamentos/como-usar.mdx): a lista de #-como-navegar ganha a classe sl-trilho (P-04).
// - Quickstart do MCP (020-assets/mcp/02-quickstart.md): as secções «Opção N» seguidas ficam num <div class="sl-opcoes">,
//   que conta como um passo do trilho (P-04, em CSS).
// - Exemplo-playbook do cross-check (002-cross-check-normativo/exemplo-playbook/*.md): <IndiceSeccoes> a seguir ao H1.
// Cobertura por capítulo (fatia n77; proposta do n74 §3.3, decisão d69: D7 a, D8 b):
// - Intros dos capítulos 01–14 (010-sbd-manual/NN-…/intro.md; o Cap. 00 fica de fora, tema 3, Emenda 3): uma secção nova,
//   «Obrigações regulatórias a que este capítulo responde» (#obrigacoes-regulatorias, o mesmo id no PT e no EN), com o
//   <hr>, o H2 e <ObrigacoesCapitulo cap="NN" />, antes de #-políticas-organizacionais-relevantes; sem essa secção, o
//   bloco fica no fim da página. O H2 entra no TOC, antes das políticas, e no índice de secções (P-10).
// - Catálogos de requisitos (010-sbd-manual/NN-…/addon/*.md): cada linha de tabela cuja 1.ª célula é um id de requisito
//   («AUT-001», «REQ-AGN-003») ganha id="req-<id em minúsculas>", na primeira vez que o id aparece na página, para que
//   as etiquetas da secção #cobertura liguem à linha (src/plugins/cobertura/dados.js); um id que já exista na página
//   não se repete. O prefixo req- evita os ids das «Nota detalhada — ARC-014 {#arc-014}».
// Se a página deixar de ter o ponto de ancoragem (o H1 ou os H2 com estes ids), o build avisa e a página fica sem o bloco.
//
// Cache: como no plugin das secções, ao mudar este ficheiro sobe-se a opção `versao` em docusaurus.config.ts.

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const eElemento = (n, tag) => n.type === 'element' && n.tagName === tag;
const eEspaco = (n) => n.type === 'text' && !n.value.trim();
const eSeccao = (n) => eElemento(n, 'section') && [].concat(n.properties?.className || []).includes('sl-sec');
const idDe = (n) => n.properties?.id;
// O Docusaurus põe o H1 do documento dentro de um <header> (JSX) antes dos plugins rehype: conta como o H1.
const h1De = (n) =>
  eElemento(n, 'h1') ? n : n.type === 'mdxJsxFlowElement' && n.name === 'header' ? (n.children || []).find((c) => eElemento(c, 'h1')) : undefined;

const jsx = (name, attrs = {}) => ({
  type: 'mdxJsxFlowElement',
  name,
  attributes: Object.entries(attrs).map(([k, v]) => ({type: 'mdxJsxAttribute', name: k, value: v})),
  children: [],
});

const texto = (n) => (n.type === 'text' ? n.value : (n.children || []).map(texto).join(''));
const classes = (n) => [].concat(n.properties?.className || []);
const comClasse = (n, ...c) => {
  n.properties = {...n.properties, className: [...classes(n), ...c]};
  return n;
};
const el = (tagName, properties, children = []) => ({type: 'element', tagName, properties, children});

const avisar = (ficheiro, msg) => console.warn(`[WARNING] Plugin paineis: ${ficheiro}: ${msg}`);

// Que página é: pelo caminho do ficheiro, igual no cânone PT, nas traduções EN e em src/pages.
function receita(caminho) {
  const p = (caminho || '').split('\\').join('/');
  if (/\/(docs\/sbd-toe|docusaurus-plugin-content-docs\/current|src\/pages|docusaurus-plugin-content-pages)\/tldr\.mdx?$/.test(p)) return {tipo: 'tldr'};
  if (/\/002-cross-check-normativo\/01-intro\.mdx?$/.test(p)) return {tipo: 'crosscheck'};
  const m = /\/002-cross-check-normativo\/([^/]+)\/01-intro\.mdx?$/.exec(p);
  if (m && m[1] !== 'exemplo-playbook') return {tipo: 'regulamento', pasta: m[1]};
  const pp = /\/00-fundamentos\/roles-responsabilidades\/([a-z0-9-]+)\.mdx?$/.exec(p);
  if (pp && pp[1] !== 'intro') return {tipo: 'papel', papel: pp[1]};
  const ck = /\/010-sbd-manual\/\d{2}-([^/]+)\/canon\/20-checklist-revisao\.mdx?$/.exec(p);
  if (ck) return {tipo: 'checklist', capitulo: ck[1]};
  const po = /\/020-assets\/policies\/\d+_(policy-[a-z0-9-]+)\.mdx?$/.exec(p);
  if (po) return {tipo: 'politica', id: po[1]};
  const it = /\/010-sbd-manual\/(\d{2})-[^/]+\/intro\.mdx?$/.exec(p);
  if (it) return {tipo: 'intro', cap: it[1], leitura: it[1] !== '00'};
  if (/\/010-sbd-manual\/\d{2}-[^/]+\/addon\/[^/]+\.mdx?$/.test(p)) return {tipo: 'catalogo'};
  if (/\/010-sbd-manual\/00-fundamentos\/macro-processos\.mdx?$/.test(p)) return {tipo: 'macro'};
  if (/\/010-sbd-manual\/00-fundamentos\/como-usar\.mdx?$/.test(p)) return {tipo: 'comousar'};
  if (/\/002-cross-check-normativo\/[^/]+\/90-requisitos-aplicaveis\.mdx?$/.test(p)) return {tipo: 'requisitos'};
  if (/\/002-cross-check-normativo\/exemplo-playbook\/[^/_][^/]*\.mdx?$/.test(p)) return {tipo: 'playbook'};
  if (/\/020-assets\/mcp\/02-quickstart\.mdx?$/.test(p)) return {tipo: 'mcpquick'};
  if (/\/(src\/pages|docusaurus-plugin-content-pages)\/faq\.mdx?$/.test(p)) return {tipo: 'faq'};
  if (/\/(src\/pages|docusaurus-plugin-content-pages)\/licenciamento\.mdx?$/.test(p)) return {tipo: 'licenca'};
  return null;
}

function tldr(filhos, ficheiro) {
  const iH1 = filhos.findIndex((n) => idDe(h1De(n) || {}) === 'tldr-sbdtoe');
  if (iH1 < 0) avisar(ficheiro, 'sem o H1 #tldr-sbdtoe, fica sem a faixa de factos');
  else {
    let i = iH1 + 1;
    while (i < filhos.length && eEspaco(filhos[i])) i += 1;
    const depois = i < filhos.length && eElemento(filhos[i], 'blockquote') ? i : iH1;
    filhos.splice(depois + 1, 0, jsx('FaixaFactos'));
  }

  // As listas de «2. Como usar», «3. Pilares» e «6. Maturidade» ganham uma classe, para o CSS (§15a) as encontrar: o
  // tema tira o id aos H1 que não são o título, por isso «#como-usar + ol» não chegava à página.
  const LISTAS = {'como-usar': 'sl-tldr-passos', pilares: 'sl-tldr-pilares', maturidade: 'sl-tldr-maturidade'};
  for (const [id, classe] of Object.entries(LISTAS)) {
    const i = filhos.findIndex((n) => eElemento(n, 'h1') && idDe(n) === id);
    let j = i + 1;
    while (i >= 0 && j < filhos.length && eEspaco(filhos[j])) j += 1;
    const lista = i >= 0 ? filhos[j] : null;
    if (lista && (eElemento(lista, 'ol') || eElemento(lista, 'ul'))) {
      lista.properties = {...lista.properties, className: [...[].concat(lista.properties?.className || []), classe]};
    } else avisar(ficheiro, `sem a lista a seguir ao H1 #${id}, fica como está`);
  }

  const eCap = (n) => eSeccao(n) && n.children.some((c) => eElemento(c, 'h2') && /^tldr-cap\d{2}$/.test(idDe(c)));
  let caps = 0;
  for (const s of filhos.filter(eCap)) {
    const iH2 = s.children.findIndex((c) => eElemento(c, 'h2'));
    s.children.splice(iH2 + 1, 0, jsx('TipoCapitulo', {n: idDe(s.children[iH2]).slice(-2)}));
    caps += 1;
  }
  if (!caps) { avisar(ficheiro, 'sem H2 #tldr-capNN, os capítulos ficam como estão'); return filhos; }

  // as secções de capítulo seguidas (com o espaço entre elas) passam a um contentor só
  const inicio = filhos.findIndex(eCap);
  let fim = inicio;
  for (let i = inicio; i < filhos.length; i += 1) {
    if (eCap(filhos[i])) fim = i;
    else if (!eEspaco(filhos[i])) break;
  }
  const grelha = {type: 'element', tagName: 'div', properties: {className: ['sl-tldr-capitulos']}, children: filhos.slice(inicio, fim + 1)};
  filhos.splice(inicio, fim - inicio + 1, grelha);
  return filhos;
}

// ---------------------------------------------------------------- Papéis (M5)

// P-11 nas «Atividades por Capítulo»: cada H3 da secção e o que se segue, até ao H3 seguinte, num <details> cujo
// <summary> é o H3 (o id, a âncora e o TOC ficam iguais). O MDX troca o <details> pelo Details do tema.
function papel(filhos, r, ficheiro) {
  const iH1 = filhos.findIndex((n) => h1De(n));
  if (iH1 < 0) avisar(ficheiro, 'sem H1, fica sem a ficha do papel');
  else filhos.splice(iH1 + 1, 0, jsx('FichaPapel', {papel: r.papel}));

  const s = filhos.find((n) => eSeccao(n) && n.children.some((c) => eElemento(c, 'h2') && idDe(c) === 'atividades-por-capítulo'));
  if (!s) { avisar(ficheiro, 'sem a secção #atividades-por-capítulo, fica sem acordeão'); return; }
  const novos = [];
  let aberto = null;
  for (const n of s.children) {
    if (eElemento(n, 'h3')) {
      aberto = el('details', {className: ['sl-papel-cap']}, [el('summary', {}, [n])]);
      novos.push(aberto);
    } else if (aberto && eElemento(n, 'hr')) {
      aberto = null;  // o «---» do fim da secção fica fora do último acordeão
      novos.push(n);
    } else if (aberto) aberto.children.push(n);
    else novos.push(n);
  }
  s.children = novos;
}

// ---------------------------------------------------------------- Checklists (M7, P-12)

const RE_NIVEL = /\((L[1-3](?:\s*[–—-]\s*L[1-3]|\s*\/\s*L[1-3]|\+)?)\)/g;
const RE_REQ = /^[A-Z]{2,4}(?:-[A-Z]{2,4})?-\d{3}$/;
const eColunaVerificado = (t) => /^(verificado|verified)\??$/i.test(t.trim());

// Onde cada requisito está definido: a tabela «ID | nome | L1 | L2 | L3 | …» de um catálogo de addon do cânone PT
// (a mesma leitura de scripts/reg_context_lib.py, load_master). O URL segue o Docusaurus: sem os prefixos numéricos,
// o último segmento é o id do front matter, e sem /en, que o <Link> põe. Lido uma vez por build.
// A âncora #req-<id> está num <tr>, que o Docusaurus não regista como âncora (só títulos, <a id> e <li id>): a etiqueta
// leva data-noBrokenLinkCheck, e a verificação das ligações e âncoras faz-se sobre o HTML compilado.
let catalogosCache = null;
function catalogosDeRequisitos() {
  if (catalogosCache) return catalogosCache;
  catalogosCache = new Map();
  const raiz = fileURLToPath(new URL('../../../docs/sbd-toe/010-sbd-manual/', import.meta.url));
  let caps = [];
  try { caps = fs.readdirSync(raiz).filter((d) => /^\d\d-/.test(d)).sort(); } catch { return catalogosCache; }
  for (const cap of caps) {
    const pasta = path.join(raiz, cap, 'addon');
    if (!fs.existsSync(pasta)) continue;
    for (const f of fs.readdirSync(pasta).filter((x) => /\.mdx?$/.test(x)).sort()) {
      const t = fs.readFileSync(path.join(pasta, f), 'utf8');
      const id = /^id:\s*(\S+)\s*$/m.exec(t.split('\n---', 1)[0])?.[1];
      const url = `/sbd-toe/sbd-manual/${cap.replace(/^\d+[-_]/, '')}/addon/${id || f.replace(/\.mdx?$/, '').replace(/^\d+[-_]/, '')}`;
      let naTabela = false;
      for (const linha of t.split('\n')) {
        if (!linha.startsWith('|')) { naTabela = false; continue; }
        const c = linha.trim().replace(/^\||\|$/g, '').split('|').map((x) => x.trim());
        if (c.length >= 5 && c[0] === 'ID' && c[2] === 'L1' && c[3] === 'L2' && c[4] === 'L3') { naTabela = true; continue; }
        const rid = naTabela && /^[*`]*([A-Z]{2,4}(?:-[A-Z]{2,4})?-\d{3})[*`]*$/.exec(c[0])?.[1];
        if (rid && !catalogosCache.has(rid)) catalogosCache.set(rid, `${url}#req-${rid.toLowerCase()}`);
      }
    }
  }
  return catalogosCache;
}

function checklist(filhos, r, ficheiro) {
  const tabelas = [];
  const procurar = (lista) => lista.forEach((n, i) => {
    if (eElemento(n, 'table')) tabelas.push([lista, i]);
    else if (eSeccao(n)) procurar(n.children);
  });
  procurar(filhos);
  const achada = tabelas.find(([lista, i]) => {
    const th = (lista[i].children.find((c) => eElemento(c, 'thead'))?.children.find((c) => eElemento(c, 'tr'))?.children || []).filter((c) => eElemento(c, 'th'));
    return th.length === 2 && eColunaVerificado(texto(th[1]));
  });
  if (!achada) { avisar(ficheiro, 'sem a tabela «Item | Verificado?», fica como está'); return; }
  const [lista, i] = achada;

  const catalogos = catalogosDeRequisitos();

  const linhas = (lista[i].children.find((c) => eElemento(c, 'tbody'))?.children || []).filter((c) => eElemento(c, 'tr'));
  let comNivel = 0;
  let comReq = 0;
  const itens = linhas.map((tr, k) => {
    const td = tr.children.find((c) => eElemento(c, 'td'));
    const niveis = [...texto(td).matchAll(RE_NIVEL)].map((m) => m[1].replace(/\s+/g, ''));
    const reqs = [];
    const juntar = (n) => {
      if (eElemento(n, 'code') && RE_REQ.test(texto(n)) && !reqs.includes(texto(n))) reqs.push(texto(n));
      (n.children || []).forEach(juntar);
    };
    juntar(td);
    if (niveis.length) comNivel += 1;
    if (reqs.length) comReq += 1;
    const tags = [
      ...niveis.map((nv) => el('span', {className: ['sl-ck__nivel']}, [{type: 'text', value: nv}])),
      ...reqs.map((id) =>
        catalogos.has(id)
          ? el('a', {className: ['sl-ck__req'], href: catalogos.get(id), 'data-noBrokenLinkCheck': true}, [{type: 'text', value: id}])
          : el('span', {className: ['sl-ck__req']}, [{type: 'text', value: id}]),
      ),
    ];
    return el('li', {className: ['sl-ck']}, [
      el('span', {className: ['sl-ck__n'], ariaHidden: 'true'}, [{type: 'text', value: String(k + 1).padStart(2, '0')}]),
      el('span', {className: ['sl-ck__txt']}, td.children),
      ...(tags.length ? [el('span', {className: ['sl-ck__tags']}, tags)] : []),
    ]);
  });
  const resumo = jsx('ChecklistResumo', {itens: String(itens.length), niveis: String(comNivel), requisitos: String(comReq)});
  lista.splice(i, 1, resumo, el('ol', {className: ['sl-ckl']}, itens));
}

// ---------------------------------------------------------------- Políticas (M4)

const RE_NUM_H2 = /^\s*(\d+)[.)]\s*(.*)$/;

function politica(filhos, r, ficheiro) {
  const seccoes = filhos.filter(eSeccao);
  const iH1 = filhos.findIndex((n) => h1De(n));
  if (iH1 < 0) { avisar(ficheiro, 'sem H1, fica sem a ficha da política'); return; }

  // P-10 · índice das secções: uma ficha por H2 de topo, com o número do próprio título («1. Objetivo» → 1 · Objetivo)
  const fichas = seccoes
    .map((s) => s.children.find((c) => eElemento(c, 'h2')))
    .filter((h) => h && idDe(h))
    .map((h) => {
      const m = RE_NUM_H2.exec(texto(h));
      const nome = (m ? m[2] : texto(h)).trim();
      return el('a', {href: `#${idDe(h)}`}, m ? [el('span', {}, [{type: 'text', value: m[1]}]), {type: 'text', value: ` ${nome}`}] : [{type: 'text', value: nome}]);
    });
  const indice = {...jsx('IndiceSeccoes'), children: fichas};
  filhos.splice(iH1 + 1, 0, jsx('FichaPolitica', {id: r.id}), ...(fichas.length > 1 ? [indice] : []));

  // P-07 · faixa L1 · L2 · L3: a primeira tabela da §2, se for «Nível | Obrigatoriedade» com as linhas L1, L2 e L3
  const s2 = seccoes.find((s) => s.children.some((c) => eElemento(c, 'h2') && /^\s*2[.)]/.test(texto(c))));
  const tabela = s2?.children.find((c) => eElemento(c, 'table'));
  if (!tabela) return;
  const thead = tabela.children.find((c) => eElemento(c, 'thead'));
  const tbody = tabela.children.find((c) => eElemento(c, 'tbody'));
  const cab = (thead?.children.find((c) => eElemento(c, 'tr'))?.children || []).filter((c) => eElemento(c, 'th')).map((c) => texto(c).trim());
  const linhas = (tbody?.children || []).filter((c) => eElemento(c, 'tr'));
  const primeira = (tr) => texto(tr.children.find((c) => eElemento(c, 'td')) || {}).trim();
  const forma =
    cab.length === 2 && /^(nível|level)$/i.test(cab[0]) && /^(obrigatoriedade|applicability)$/i.test(cab[1]) &&
    linhas.length === 3 && linhas.map(primeira).join() === 'L1,L2,L3';
  if (!forma) return;
  // display: grid nas linhas tira a semântica de tabela em alguns leitores de ecrã: os papéis ARIA repõem-na
  comClasse(tabela, 'sl-niveis').properties.role = 'table';
  for (const g of [thead, tbody]) g.properties = {...g.properties, role: 'rowgroup'};
  for (const tr of [...(thead.children || []), ...(tbody.children || [])].filter((c) => eElemento(c, 'tr'))) {
    tr.properties = {...tr.properties, role: 'row'};
    tr.children.filter((c) => eElemento(c, 'th')).forEach((c) => { c.properties = {...c.properties, role: 'columnheader'}; });
    tr.children.filter((c) => eElemento(c, 'td')).forEach((c, k) => { c.properties = {...c.properties, role: k === 0 ? 'rowheader' : 'cell'}; });
  }
}

// ---------------------------------------------------------------- Leitura longa (n64)

// Os capítulos pelo número, para as ligações dos cartões (os mesmos slugs de src/components/DocEyebrow.tsx).
const SLUG = {
  '00': 'fundamentos', '01': 'classificacao-aplicacoes', '02': 'requisitos-seguranca', '03': 'threat-modeling',
  '04': 'arquitetura-segura', '05': 'dependencias-sbom-sca', '06': 'desenvolvimento-seguro', '07': 'cicd-seguro',
  '08': 'iac-infraestrutura', '09': 'containers-imagens', '10': 'testes-seguranca', '11': 'deploy-seguro',
  '12': 'monitorizacao-operacoes', '13': 'formacao-onboarding', '14': 'governanca-contratacao',
};
const urlCapitulo = (n) => (SLUG[n] ? `/sbd-toe/sbd-manual/${SLUG[n]}/intro` : null);
const RE_EMOJI = /^[\s\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}]+/u;
const semEmoji = (t) => t.replace(RE_EMOJI, '').trim();
const naoEspaco = (lista) => (lista || []).filter((n) => !eEspaco(n));
const temLigacao = (n) => eElemento(n, 'a') || (n.children || []).some(temLigacao);
const h2De = (s) => s.children.find((c) => eElemento(c, 'h2'));

// P-10 · as fichas do índice de secções a partir dos H2 de topo: o número do título, se o tiver («1. 🧭 O que cobre»,
// «🧪 2. Prescrição …»), e o nome sem o emoji, cortado no «:» ou no « (» para a ficha caber numa linha.
function fichasCurtas(seccoes) {
  return seccoes
    .map(h2De)
    .filter((h) => h && idDe(h))
    .map((h) => {
      const t = semEmoji(texto(h));
      const m = RE_NUM_H2.exec(t);
      const nome = semEmoji(m ? m[2] : t).split(/:\s| \(/)[0].trim();
      return el('a', {href: `#${idDe(h)}`}, m ? [el('span', {}, [{type: 'text', value: m[1]}]), {type: 'text', value: ` ${nome}`}] : [{type: 'text', value: nome}]);
    });
}

function indiceAposH1(filhos, ficheiro) {
  const iH1 = filhos.findIndex((n) => h1De(n));
  if (iH1 < 0) { avisar(ficheiro, 'sem H1, fica sem o índice de secções'); return; }
  const fichas = fichasCurtas(filhos.filter(eSeccao));
  if (fichas.length > 1) filhos.splice(iH1 + 1, 0, {...jsx('IndiceSeccoes'), children: fichas});
}

// Um cartão de ligação a um capítulo: «§NN», o nome tal como está no texto e a relação. Sem ligação à volta se o
// texto já tiver uma (não se aninham <a>) ou se o número não for de um capítulo.
function cartaoCapitulo(n, nome, desc) {
  const url = urlCapitulo(n);
  const dentro = [
    el('span', {className: ['sl-ligacao__n']}, [{type: 'text', value: `§${n}`}]),
    el('strong', {}, nome),
    ...(desc.length ? [el('span', {className: ['sl-ligacao__desc']}, desc)] : []),
  ];
  const liga = url && ![...nome, ...desc].some(temLigacao);
  return el('li', {className: ['sl-ligacao']}, [liga ? el('a', {href: url}, dentro) : el('span', {}, dentro)]);
}

function intro(filhos, r, ficheiro, tree, lingua) {
  if (!r.leitura) return; // o Cap. 00 não recebe nada: nem a leitura longa do n64 nem o bloco das obrigações (tema 3, Emenda 3)
  obrigacoesCapitulo(filhos, r.cap, tree, lingua);
  indiceAposH1(filhos, ficheiro);

  // P-05 · as teses: blockquote com um parágrafo só, todo em itálico
  const eTese = (bq) => {
    const ps = naoEspaco(bq.children);
    return ps.length === 1 && eElemento(ps[0], 'p') && naoEspaco(ps[0].children).every((c) => eElemento(c, 'em'));
  };
  const teses = (lista) => lista.forEach((n) => {
    if (eElemento(n, 'blockquote') && eTese(n)) comClasse(n, 'sl-pull');
    else if (eSeccao(n)) teses(n.children);
  });
  teses(filhos);

  // P-03 · «Ligações a outros capítulos»: a tabela «Capítulo | Relação» da secção passa a cartões
  const s = filhos.find((n) => eSeccao(n) && idDe(h2De(n) || {}) === '-ligações-a-outros-capítulos');
  const iT = s ? s.children.findIndex((c) => eElemento(c, 'table')) : -1;
  if (iT >= 0) {
    const linhas = (s.children[iT].children.find((c) => eElemento(c, 'tbody'))?.children || []).filter((c) => eElemento(c, 'tr'));
    const cartoes = linhas.map((tr) => {
      const [c1, c2] = tr.children.filter((c) => eElemento(c, 'td'));
      const m = /(\d{1,2})/.exec(texto(c1 || {}));
      return m && c2 ? cartaoCapitulo(m[1].padStart(2, '0'), c1.children, c2.children) : null;
    });
    // o cabeçalho da tabela («Capítulo | Relação técnica») fica por cima dos cartões, como rótulo: o texto não se perde
    const th = (s.children[iT].children.find((c) => eElemento(c, 'thead'))?.children.find((c) => eElemento(c, 'tr'))?.children || []).filter((c) => eElemento(c, 'th'));
    const cab = th.length ? [el('p', {className: ['sl-ligacoes__cab']}, th.map((c) => el('span', {}, c.children)))] : [];
    if (cartoes.length && cartoes.every(Boolean)) s.children.splice(iT, 1, ...cab, el('ul', {className: ['sl-ligacoes']}, cartoes));
    else avisar(ficheiro, 'a tabela das ligações a outros capítulos não tem a forma «Cap. N | relação», fica como está');
  }
  // … e a lista a seguir ao parágrafo «Ligação a outros capítulos:» (Cap. 05), com o capítulo em negrito em cada item
  const iP = filhos.findIndex((n) => eElemento(n, 'p') && /^(liga[çc](ão|ões) a outros capítulos|links? to other chapters):?$/i.test(texto(n).trim()));
  if (iP >= 0) {
    let j = iP + 1;
    while (j < filhos.length && eEspaco(filhos[j])) j += 1;
    const ul = filhos[j];
    const itens = ul && eElemento(ul, 'ul') ? ul.children.filter((c) => eElemento(c, 'li')) : [];
    const cartoes = itens.map((li) => {
      const [primeiro, ...resto] = naoEspaco(li.children);
      const m = primeiro && eElemento(primeiro, 'strong') && /^(?:cap|ch)\.\s*(\d{1,2})/i.exec(texto(primeiro));
      return m ? cartaoCapitulo(m[1].padStart(2, '0'), primeiro.children, resto) : null;
    });
    if (cartoes.length && cartoes.every(Boolean)) filhos.splice(j, 1, el('ul', {className: ['sl-ligacoes']}, cartoes));
  }
}

// ---------------------------------------------------------------- Cobertura por capítulo (n77)

const OBRIGACOES = {
  id: 'obrigacoes-regulatorias',
  pt: 'Obrigações regulatórias a que este capítulo responde',
  en: 'Regulatory obligations this chapter answers',
};
const POLITICAS_RELEVANTES = '-políticas-organizacionais-relevantes';

// Um item do `export const toc = [...]` que o Docusaurus põe no MDX (como em src/plugins/cobertura/rehype.js).
const literal = (k, v) => ({type: 'Property', kind: 'init', method: false, shorthand: false, computed: false, key: {type: 'Identifier', name: k}, value: {type: 'Literal', value: v}});
function tocAntesDe(tree, item, antesDe) {
  const chave = (p) => p.key?.name ?? p.key?.value;
  for (const n of tree.children) {
    if (n.type !== 'mdxjsEsm') continue;
    for (const st of n.data?.estree?.body || []) {
      for (const d of st.declaration?.declarations || []) {
        if (d.id?.name !== 'toc' || d.init?.type !== 'ArrayExpression') continue;
        const novo = {type: 'ObjectExpression', properties: Object.entries(item).map(([k, v]) => literal(k, v))};
        const i = d.init.elements.findIndex((e) => e?.properties?.find((p) => chave(p) === 'id')?.value?.value === antesDe);
        d.init.elements.splice(i < 0 ? d.init.elements.length : i, 0, novo);
      }
    }
  }
}

function obrigacoesCapitulo(filhos, cap, tree, lingua) {
  const titulo = OBRIGACOES[lingua];
  const seccao = el('section', {className: ['sl-sec', 'sl-capb'], id: `sec-${OBRIGACOES.id}`}, [
    el('hr', {}),
    el('h2', {id: OBRIGACOES.id}, [{type: 'text', value: titulo}]),
    jsx('ObrigacoesCapitulo', {cap}),
  ]);
  const i = filhos.findIndex((n) => eSeccao(n) && idDe(h2De(n) || {}) === POLITICAS_RELEVANTES);
  // sem «Políticas Organizacionais Relevantes» (Cap. 00), a secção fica no fim, depois da última
  filhos.splice(i < 0 ? filhos.length : i, 0, seccao);
  tocAntesDe(tree, {value: titulo, id: OBRIGACOES.id, level: 2}, i < 0 ? null : POLITICAS_RELEVANTES);
}

// D8 b · um id por linha dos catálogos: «AUT-001» → id="req-aut-001", só na 1.ª linha com esse id e se o id estiver livre
const RE_ID_LINHA = /^[A-Z]{2,5}(?:-[A-Z]{2,5})?-\d{3}$/;
function catalogo(tree) {
  const usados = new Set();
  const juntar = (n) => {
    if (n.properties?.id) usados.add(String(n.properties.id));
    (n.children || []).forEach(juntar);
  };
  juntar(tree);
  const linhas = (n) => {
    if (eElemento(n, 'tr')) {
      const td = n.children.find((c) => eElemento(c, 'td') || eElemento(c, 'th'));
      const t = td && eElemento(td, 'td') ? texto(td).trim() : '';
      const id = RE_ID_LINHA.test(t) ? `req-${t.toLowerCase()}` : null;
      if (id && !usados.has(id) && !n.properties?.id) {
        n.properties = {...n.properties, id};
        usados.add(id);
      }
      return;
    }
    (n.children || []).forEach(linhas);
  };
  linhas(tree);
}

// Os <details> do P-11 a partir dos H3 de uma secção: cada H3 e o que se segue até ao H3 seguinte (um «---» fecha o
// último). `abrir(h3, k)` diz se começa aberto. O que vem antes do 1.º H3 fica como está.
function acordeoesH3(s, classe, abrir = () => false) {
  const novos = [];
  let aberto = null;
  let k = 0;
  for (const n of s.children) {
    if (eElemento(n, 'h3')) {
      aberto = el('details', {className: [classe], ...(abrir(n, k) ? {open: true} : {})}, [el('summary', {}, [n])]);
      k += 1;
      novos.push(aberto);
    } else if (aberto && eElemento(n, 'hr')) {
      aberto = null;
      novos.push(n);
    } else if (aberto) aberto.children.push(n);
    else novos.push(n);
  }
  s.children = novos;
}

function macro(filhos, ficheiro) {
  // a tabela-resumo «Os cinco macro-processos»: rótulo (MP1) → percurso e continuidade
  const resumo = filhos.find((n) => eSeccao(n) && idDe(h2De(n) || {}) === 'os-cinco-macro-processos');
  const tabela = resumo?.children.find((c) => eElemento(c, 'table'));
  const dados = {};
  for (const tr of (tabela?.children.find((c) => eElemento(c, 'tbody'))?.children || []).filter((c) => eElemento(c, 'tr'))) {
    const td = tr.children.filter((c) => eElemento(c, 'td')).map((c) => texto(c).trim());
    if (/^MP\d$/.test(td[0])) dados[td[0]] = {percurso: td[2], continuidade: td[3]};
  }
  if (!Object.keys(dados).length) avisar(ficheiro, 'sem a tabela #os-cinco-macro-processos, as fichas ficam sem percurso');

  const abertas = /^(atividades|evidência-esperada)(-\d+)?$/;
  let mps = 0;
  for (const s of filhos.filter((n) => eSeccao(n) && /^mp\d-/.test(idDe(h2De(n) || {}) || ''))) {
    const mp = `MP${idDe(h2De(s)).charAt(2)}`;
    acordeoesH3(s, 'sl-mp-sub', (h3) => abertas.test(idDe(h3) || ''));
    // a 1.ª subsecção («Finalidade e invariante») sai do acordeão para dentro da ficha, sem o <summary>
    const i = s.children.findIndex((c) => eElemento(c, 'details') && /^finalidade-e-invariante(-\d+)?$/.test(idDe(c.children[0].children[0]) || ''));
    if (i < 0) { avisar(ficheiro, `${mp} sem «Finalidade e invariante», fica sem a ficha`); continue; }
    const [summary, ...corpo] = s.children[i].children;
    const d = dados[mp] || {};
    s.children[i] = {
      ...jsx('FichaMacroProcesso', {mp, ...(d.percurso ? {percurso: d.percurso} : {}), ...(d.continuidade ? {continuidade: d.continuidade} : {})}),
      children: [summary.children[0], ...corpo],
    };
    mps += 1;
  }
  if (!mps) avisar(ficheiro, 'sem secções #mpN-…, fica como está');
}

const MARCA = {'✔': 'base', '▲': 'regime', '—': 'nao'};

function requisitos(filhos, ficheiro) {
  let n = 0;
  const procurar = (lista) => lista.forEach((t, i) => {
    if (eSeccao(t)) { procurar(t.children); return; }
    if (!eElemento(t, 'table')) return;
    const cab = (t.children.find((c) => eElemento(c, 'thead'))?.children.find((c) => eElemento(c, 'tr'))?.children || [])
      .filter((c) => eElemento(c, 'th')).map((c) => texto(c).trim());
    if (cab.slice(2, 5).join() !== 'L1,L2,L3') return;
    for (const tr of (t.children.find((c) => eElemento(c, 'tbody'))?.children || []).filter((c) => eElemento(c, 'tr'))) {
      const td = tr.children.filter((c) => eElemento(c, 'td'));
      tr.properties = {...tr.properties, dataL1: MARCA[texto(td[2]).trim()] || 'outro', dataL2: MARCA[texto(td[3]).trim()] || 'outro', dataL3: MARCA[texto(td[4]).trim()] || 'outro'};
    }
    lista[i] = {...jsx('FiltroRequisitos'), children: [t]};
    n += 1;
  });
  procurar(filhos);
  if (!n) avisar(ficheiro, 'sem tabelas com as colunas L1, L2 e L3, fica sem filtro');
}

function faq(filhos, ficheiro) {
  const seccoes = filhos.filter(eSeccao);
  if (!seccoes.length) { avisar(ficheiro, 'sem secções (H2), fica sem acordeão'); return; }
  seccoes.forEach((s, k) => acordeoesH3(s, 'sl-faq-q', (h3, j) => k === 0 && j === 0));
}

function licenca(filhos, ficheiro) {
  const iH1 = filhos.findIndex((n) => h1De(n));
  if (iH1 < 0) avisar(ficheiro, 'sem H1, fica sem a ficha da licença');
  else filhos.splice(iH1 + 1, 0, jsx('FichaLicenca'));
  // «Esta licença permite:» + a lista: o 1.º item é o que se pode fazer, os seguintes as condições
  const s = filhos.find((n) => eSeccao(n) && idDe(h2De(n) || {}) === 'licenciamento');
  const iP = s ? s.children.findIndex((c) => eElemento(c, 'p') && /^(esta licença permite|this licen[cs]e allows):?$/i.test(texto(c).trim())) : -1;
  let j = iP + 1;
  while (iP >= 0 && j < s.children.length && eEspaco(s.children[j])) j += 1;
  const ul = iP >= 0 ? s.children[j] : null;
  const itens = ul && eElemento(ul, 'ul') ? ul.children.filter((c) => eElemento(c, 'li')) : [];
  if (itens.length < 2) { avisar(ficheiro, 'sem a lista a seguir a «Esta licença permite:», fica como está'); return; }
  s.children.splice(j, 1, {...jsx('CondicoesLicenca'), children: [el('ul', {}, [itens[0]]), el('ul', {}, itens.slice(1))]});
}

function comoUsar(filhos, ficheiro) {
  const s = filhos.find((n) => eSeccao(n) && idDe(h2De(n) || {}) === '-como-navegar');
  const ul = s?.children.find((c) => eElemento(c, 'ul'));
  if (ul) comClasse(ul, 'sl-trilho');
  else avisar(ficheiro, 'sem a lista de #-como-navegar, fica como está');
}

function mcpQuick(filhos, ficheiro) {
  const eOpcao = (n) => eSeccao(n) && /^op[çc][ãa]o-\d/.test(idDe(h2De(n) || {}) || '');
  const inicio = filhos.findIndex(eOpcao);
  if (inicio < 0) { avisar(ficheiro, 'sem as secções «Opção N», fica como está'); return; }
  let fim = inicio;
  for (let i = inicio; i < filhos.length; i += 1) {
    if (eOpcao(filhos[i])) fim = i;
    else if (!eEspaco(filhos[i])) break;
  }
  filhos.splice(inicio, fim - inicio + 1, el('div', {className: ['sl-opcoes']}, filhos.slice(inicio, fim + 1)));
}

export default function rehypePaineis() {
  return (tree, file) => {
    const r = receita(file?.path);
    if (!r) return;
    const filhos = tree.children;
    const ficheiro = (file.path || '').replace(/^.*?\/(docs|i18n|src)\//, '$1/');
    const lingua = (file.path || '').split('\\').join('/').includes('/i18n/en/') ? 'en' : 'pt';

    if (r.tipo === 'tldr') {
      tree.children = tldr(filhos, ficheiro);
    } else if (r.tipo === 'crosscheck') {
      const i = filhos.findIndex(eSeccao);
      if (i < 0) avisar(ficheiro, 'sem secções (H2), fica sem o painel de cobertura');
      else filhos.splice(i, 0, jsx('PainelCobertura'));
    } else if (r.tipo === 'papel') {
      papel(filhos, r, ficheiro);
    } else if (r.tipo === 'checklist') {
      checklist(filhos, r, ficheiro);
    } else if (r.tipo === 'politica') {
      politica(filhos, r, ficheiro);
    } else if (r.tipo === 'intro') {
      intro(filhos, r, ficheiro, tree, lingua);
    } else if (r.tipo === 'catalogo') {
      catalogo(tree);
    } else if (r.tipo === 'macro') {
      macro(filhos, ficheiro);
    } else if (r.tipo === 'requisitos') {
      requisitos(filhos, ficheiro);
    } else if (r.tipo === 'faq') {
      faq(filhos, ficheiro);
    } else if (r.tipo === 'licenca') {
      licenca(filhos, ficheiro);
    } else if (r.tipo === 'comousar') {
      comoUsar(filhos, ficheiro);
    } else if (r.tipo === 'mcpquick') {
      mcpQuick(filhos, ficheiro);
    } else if (r.tipo === 'playbook') {
      indiceAposH1(filhos, ficheiro);
    } else if (r.tipo === 'regulamento') {
      const i = filhos.findIndex((n) => h1De(n));
      if (i < 0) avisar(ficheiro, 'sem H1, fica sem a ficha do regulamento');
      else filhos.splice(i + 1, 0, jsx('FichaRegulamento', {pasta: r.pasta}));
    }
  };
}
