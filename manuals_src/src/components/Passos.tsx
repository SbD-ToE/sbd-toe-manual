import React, {type ReactNode} from 'react';

// Fluxo linear numerado (sprint visual, fase B). Recebe uma lista numerada em Markdown como filhos, com linhas em
// branco à volta para o MDX a ler como Markdown: o texto continua a ser prosa, que o translate.py segmenta como
// itens de lista e o KG lê (só as etiquetas do componente saem). Só para cadeias sem ramificações nem voltas; o
// resto fica em Mermaid (guia-editorial, «Diagramas e figuras»). O estilo está em src/css/custom.css («Passos»).
export default function Passos({children}: {children: ReactNode}): ReactNode {
  return <div className="sl-passos">{children}</div>;
}
