// Passo rehype da secção #cobertura (fatia n75; proposta do n74 §6.1, decisão d69: D1 a, D2 a, D3 a, D9 b, D10 a).
// Corre depois dos das secções e dos painéis, só nas 6 páginas «Requisitos aplicáveis» do cross-check (no CSA, a página
// «Cobertura»), PT e EN. O markdown gerado (scripts/gen_reg_views.py) não muda; na árvore da página:
// - a <section id="sec-cobertura"> fica com o seu <hr> e o H2 #cobertura, e o resto (as três listas «Cobre»,
//   «Lacuna declarada» e «Fora de âmbito») dá lugar a <CoberturaRegulamento acto="…" resumo="…" />, com as linhas
//   fechadas do regulamento na língua da página (src/plugins/cobertura/dados.js);
// - a <section id="sec-forca">, que só tinha a tabela das contagens, sai: a barra das forças substitui-a e leva o id
//   «forca» (D10 a);
// - o TOC perde as entradas #forca, #cobre, #lacuna e #fora-de-ambito; as âncoras continuam a funcionar, porque o
//   componente as põe no topo da secção e ativa o filtro equivalente.
// Se a página deixar de ter a secção #cobertura, o build avisa e a página fica como está.
//
// Cache: como nos outros plugins rehype, ao mudar este ficheiro ou dados.js sobe-se a opção `versao` em docusaurus.config.ts.
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {criarDados} from './dados.js';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const SAI_DO_TOC = new Set(['forca', 'cobre', 'lacuna', 'fora-de-ambito']);

const eElemento = (n, tag) => n.type === 'element' && n.tagName === tag;
const eSeccao = (n, id) => eElemento(n, 'section') && n.properties?.id === id;
const avisar = (ficheiro, msg) => console.warn(`[WARNING] Plugin cobertura: ${ficheiro}: ${msg}`);

// O `export const toc = [...]` que o Docusaurus põe no MDX: tira os itens com estes ids.
function limparToc(tree) {
  const chave = (p) => p.key?.name ?? p.key?.value;
  for (const n of tree.children) {
    if (n.type !== 'mdxjsEsm') continue;
    for (const st of n.data?.estree?.body || []) {
      for (const d of st.declaration?.declarations || []) {
        if (d.id?.name !== 'toc' || d.init?.type !== 'ArrayExpression') continue;
        d.init.elements = d.init.elements.filter((e) => {
          const id = e?.properties?.find((p) => chave(p) === 'id');
          return !SAI_DO_TOC.has(id?.value?.value);
        });
      }
    }
  }
}

export default function rehypeCobertura() {
  return (tree, file) => {
    const p = (file?.path || '').split('\\').join('/');
    const m = /\/002-cross-check-normativo\/([^/]+)\/90-(?:requisitos-aplicaveis|cobertura)\.mdx?$/.exec(p);
    if (!m) return;
    const ficheiro = p.replace(/^.*?\/(docs|i18n)\//, '$1/');
    const lingua = p.includes('/i18n/en/') ? 'en' : 'pt';
    const dados = criarDados(SITE);
    const acto = dados.actos.find((a) => dados.pastaDe(a) === m[1]);
    if (!acto) { avisar(ficheiro, `nenhuma matriz com a pasta «${m[1]}», fica como está`); return; }

    const i = tree.children.findIndex((n) => eSeccao(n, 'sec-cobertura'));
    if (i < 0) { avisar(ficheiro, 'sem a secção #cobertura, fica como está'); return; }
    const s = tree.children[i];
    const iH2 = s.children.findIndex((c) => eElemento(c, 'h2'));
    s.children = [
      ...s.children.slice(0, iH2 + 1),
      {
        type: 'mdxJsxFlowElement',
        name: 'CoberturaRegulamento',
        attributes: [
          {type: 'mdxJsxAttribute', name: 'acto', value: acto},
          {type: 'mdxJsxAttribute', name: 'resumo', value: JSON.stringify(dados.resumo(acto, lingua))},
        ],
        children: [],
      },
    ];
    s.properties = {...s.properties, className: [...[].concat(s.properties.className || []), 'sl-cb-sec']};
    tree.children = tree.children.filter((n) => !eSeccao(n, 'sec-forca'));
    limparToc(tree);
  };
}
