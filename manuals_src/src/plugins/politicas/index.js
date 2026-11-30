// Plugin local das políticas (n56 «Pimpup», proposta §4.4, maquete M4; fatia n63).
// Lê no build as 39 políticas de docs/sbd-toe/020-assets/policies («NN_policy-….md»: o número, o id e o grupo do
// frontmatter) e as páginas «policies-relevantes» dos capítulos (010-sbd-manual/NN-…/policies-relevantes.md, no
// idioma do build), e diz, para cada política, que capítulos a citam: as ligações a /sbd-toe/assets/policies/<id>.
// Serve a ficha no topo de cada política e o filtro por capítulo do índice das políticas (src/components/Politicas).
// Uma ligação a uma política que não existe faz falhar o build, com a lista; uma política sem capítulos fica sem a
// linha «Citada em» (hoje: policy-mandates-agentes, policy-ai-bom-supply-chain e policy-monitorizacao-pos-deploy).
import fs from 'node:fs';
import path from 'node:path';
import logger from '@docusaurus/logger';
import {getPluginI18nPath} from '@docusaurus/utils';

const RE_POLITICA = /^(\d+)_(policy-.+)\.md$/;
const RE_LIGACAO = /\]\(\/sbd-toe\/assets\/policies\/(policy-[a-z0-9-]+)\/?(?:#[^)]*)?\)/g;

const frontmatter = (texto) => (/^---\n([\s\S]*?)\n---/.exec(texto) || [])[1] || '';
const campo = (fm, nome) => ((new RegExp(`^${nome}:\\s*(.*)$`, 'm').exec(fm) || [])[1] || '').trim().replace(/^["']|["']$/g, '');

export function lerPoliticas(siteDir, idioma = 'pt') {
  const docs = path.join(siteDir, 'docs/sbd-toe');
  const manual =
    idioma === 'en'
      ? path.join(
          getPluginI18nPath({localizationDir: path.join(siteDir, 'i18n/en'), pluginName: 'docusaurus-plugin-content-docs', subPaths: ['current']}),
          '010-sbd-manual',
        )
      : path.join(docs, '010-sbd-manual');
  const erros = [];

  const politicas = {};
  for (const f of fs.readdirSync(path.join(docs, '020-assets/policies')).sort()) {
    const m = RE_POLITICA.exec(f);
    if (!m) continue;
    const fm = frontmatter(fs.readFileSync(path.join(docs, '020-assets/policies', f), 'utf8'));
    const id = campo(fm, 'id') || m[2];
    politicas[id] = {n: m[1].padStart(2, '0'), grupo: campo(fm, 'grupo') || null, capitulos: []};
  }

  const pastas = fs
    .readdirSync(manual, {withFileTypes: true})
    .filter((d) => d.isDirectory() && /^\d{2}-/.test(d.name))
    .map((d) => d.name)
    .sort();
  for (const pasta of pastas) {
    const ficheiro = path.join(manual, pasta, 'policies-relevantes.md');
    if (!fs.existsSync(ficheiro)) continue;
    const cap = pasta.slice(0, 2);
    for (const [, id] of fs.readFileSync(ficheiro, 'utf8').matchAll(RE_LIGACAO)) {
      if (!politicas[id]) erros.push(`${idioma}: ${pasta}/policies-relevantes.md liga a uma política que não existe: ${id}`);
      else if (!politicas[id].capitulos.includes(cap)) politicas[id].capitulos.push(cap);
    }
  }
  if (!Object.keys(politicas).length) erros.push('nenhuma política em docs/sbd-toe/020-assets/policies');
  if (erros.length) throw new Error(`Plugin politicas: ${erros.length} erro(s).\n${erros.map((e) => `- ${e}`).join('\n')}`);
  return politicas;
}

export default function pluginPoliticas(context) {
  const {siteDir, i18n} = context;
  const docs = path.join(siteDir, 'docs/sbd-toe');
  return {
    name: 'sbd-politicas',
    getPathsToWatch() {
      return [`${docs}/020-assets/policies/*.md`, `${docs}/010-sbd-manual/*/policies-relevantes.md`];
    },
    async loadContent() {
      const idioma = i18n.currentLocale === 'en' ? 'en' : 'pt';
      const politicas = lerPoliticas(siteDir, idioma);
      // as páginas EN têm a mesma estrutura que as PT: se citarem outros capítulos, avisa-se (a ficha segue o idioma)
      if (idioma === 'en') {
        const pt = lerPoliticas(siteDir, 'pt');
        for (const [id, p] of Object.entries(politicas))
          if (p.capitulos.join() !== pt[id].capitulos.join())
            logger.warn(`Plugin politicas: ${id} citada em ${p.capitulos.join(', ') || '—'} no EN e em ${pt[id].capitulos.join(', ') || '—'} no PT`);
      }
      return politicas;
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData({politicas: content});
    },
  };
}
