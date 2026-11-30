// Plugin local dos números da faixa de factos do TL;DR (n56 «Pimpup», proposta §3 P-02 e §4.1; fatia n62).
// Conta no build, no cânone PT (a estrutura dos espelhos EN é a mesma): os capítulos do Manual (pastas «NN-…» de
// docs/sbd-toe/010-sbd-manual, Fundamentos incluído) e as políticas (ficheiros «NN_policy-….md» de
// docs/sbd-toe/020-assets/policies). Os regulamentos vêm do plugin cobertura e as user stories do índice do Mapa do
// ciclo de vida (dados globais de cada um), por isso não se contam aqui. Sem nenhum dos dois, o build falha.
import fs from 'node:fs';
import path from 'node:path';

export function contarFactos(siteDir) {
  const docs = path.join(siteDir, 'docs/sbd-toe');
  const capitulos = fs
    .readdirSync(path.join(docs, '010-sbd-manual'), {withFileTypes: true})
    .filter((d) => d.isDirectory() && /^\d{2}-/.test(d.name)).length;
  const politicas = fs.readdirSync(path.join(docs, '020-assets/policies')).filter((f) => /^\d+_policy-.+\.md$/.test(f)).length;
  if (!capitulos || !politicas) {
    throw new Error(`Plugin factos: ${capitulos} capítulos e ${politicas} políticas no cânone; a estrutura de docs/sbd-toe mudou?`);
  }
  return {capitulos, politicas};
}

export default function factos(context) {
  const docs = path.join(context.siteDir, 'docs/sbd-toe');
  return {
    name: 'sbd-factos',
    getPathsToWatch() {
      return [`${docs}/010-sbd-manual/*`, `${docs}/020-assets/policies/*.md`];
    },
    async loadContent() {
      return contarFactos(context.siteDir);
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
}
