// Plugin rehype local das secções (n56 «Pimpup», proposta §2 nível A e §3 P-03; fatia n61).
// No build, embrulha cada H2 do nível de topo do documento, e tudo o que vem a seguir até ao H2 seguinte,
// numa <section class="sl-sec" id="sec-<id do H2>" data-sec="<n.º de ordem>">. O texto não muda: só ganha
// uma caixa à volta, que os padrões de src/css/custom.css usam nas páginas onde forem ligados.
//
// Regras:
// - Só os H2 que são filhos diretos da raiz (os de dentro de componentes, admonitions ou <details> ficam como estão).
// - O que vem antes do primeiro H2 (introdução, imports, componentes de topo) fica fora de qualquer secção.
// - Um <hr> («---» do cânone) imediatamente antes de um H2 passa a ser o primeiro filho da secção desse H2:
//   é o separador dela, e assim a regra «hr + h2» do custom.css (hr-h2-dupla-linha, d41) continua a aplicar-se.
// - Os nós ESM do MDX (import/export) não entram em secções: ficam na raiz, antes da secção onde estavam.
// - Um H1 do nível de topo fecha a secção aberta: o H1 e o que se segue ficam na raiz até ao H2 seguinte (no TL;DR,
//   «# 5. Fluxo Operativo» e o resto da página deixavam de ficar dentro da secção do Capítulo 14; n62).
// - Uma página sem H2 de topo não muda.
// O id da secção deriva do id do H2 (o mesmo que o TOC e as âncoras usam), por isso é estável entre builds;
// a âncora #<id> continua a ser a do H2. Sem dependências: só percorre a árvore hast.
//
// Cache: o webpack guarda o MDX compilado em node_modules/.cache e só o deita fora quando docusaurus.config.ts
// muda; não segue este ficheiro. Por isso, ao mudar o plugin, sobe-se a opção `versao` no config (não tem outro uso).

const eH2 = (n) => n.type === 'element' && n.tagName === 'h2';
const eH1 = (n) => n.type === 'element' && n.tagName === 'h1';
const eHr = (n) => n.type === 'element' && n.tagName === 'hr';
const eEspaco = (n) => n.type === 'text' && !n.value.trim();
const eEsm = (n) => n.type === 'mdxjsEsm';

export default function rehypeSeccoes() {
  return (tree) => {
    const filhos = tree.children;
    if (!filhos.some(eH2)) return;

    const raiz = [];
    let seccao = null;
    let ordem = 0;

    // Devolve os nós do fim de `lista` que formam «<hr> + espaços» antes do H2 que se segue, retirando-os de `lista`.
    const separador = (lista) => {
      let i = lista.length - 1;
      while (i >= 0 && eEspaco(lista[i])) i -= 1;
      if (i < 0 || !eHr(lista[i])) return [];
      return lista.splice(i);
    };

    for (const no of filhos) {
      if (eH2(no)) {
        ordem += 1;
        const antes = separador(seccao ? seccao.children : raiz);
        const id = no.properties && no.properties.id;
        seccao = {
          type: 'element',
          tagName: 'section',
          properties: {
            className: ['sl-sec'],
            id: id ? `sec-${id}` : `sec-${ordem}`,
            dataSec: String(ordem),
          },
          children: [...antes, no],
        };
        raiz.push(seccao);
      } else if (seccao && eH1(no)) {
        while (seccao.children.length && eEspaco(seccao.children[seccao.children.length - 1])) raiz.push(seccao.children.pop());
        seccao = null;
        raiz.push(no);
      } else if (seccao && eEsm(no)) {
        raiz.splice(raiz.indexOf(seccao), 0, no);
      } else if (seccao) {
        seccao.children.push(no);
      } else {
        raiz.push(no);
      }
    }

    // O MDX corta o espaço em branco no fim da raiz; no fim da última secção corta-se o mesmo.
    if (seccao) while (seccao.children.length && eEspaco(seccao.children[seccao.children.length - 1])) seccao.children.pop();

    tree.children = raiz;
  };
}
