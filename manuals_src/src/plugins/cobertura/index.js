// Plugin local da cobertura normativa (n56 «Pimpup», proposta §4.3 nível B; fatia n62).
// Lê no build as matrizes do cross-check (docs/sbd-toe/002-cross-check-normativo/_matriz/*.yaml, esquema
// sbdtoe-reg-coverage/1) e o overlay _contextos-regulatorios.yaml (sbdtoe-overlay/1), conta as obrigações por força
// em cada regulamento e põe o resultado nos dados globais (usePluginData('sbd-cobertura')). Servem o <PainelCobertura>
// da entrada do cross-check e a <FichaRegulamento> do topo de cada «Introdução» (src/components/Paineis).
// O cânone não muda e não há rota nova. Se o esquema mudar (outro identificador, uma força fora do vocabulário, um
// campo obrigatório em falta), o build falha com a lista dos erros, como o plugin do Mapa do ciclo de vida.
//
// Fatia n75 (secção #cobertura redesenhada, d69): lê também translation/sources/eurlex/obrigacoes/*.json e os textos
// EUR-Lex PT e EN (src/plugins/cobertura/dados.js) e escreve, para a língua do build, um JSON estático por regulamento
// com o corpo das linhas abertas (assets/cobertura/<acto>.<lingua>.<hash>.json). Esses dados não vão para
// setGlobalData, que segue em todas as páginas: nos dados globais fica só o caminho de cada JSON.
// Fatia n76: escreve também, por regulamento, o índice de capítulo e de papel de cada obrigação (dados.js, indice), que o
// componente pede ao carregar a página, para a vista por capítulo e o filtro «Sou…». A linha fechada entra
// no HTML pelo passo rehype (src/plugins/cobertura/rehype.js), e <CoberturaRegulamento> pede o JSON ao abrir uma linha.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
import {criarDados, caminhos, FORCAS} from './dados.js';
import {criarIndices} from './indices.js';

const ESQUEMA_MATRIZ = 'sbdtoe-reg-coverage/1';
const ESQUEMA_OVERLAY = 'sbdtoe-overlay/1';
// As cinco forças, pela ordem da barra (cores em custom.css §15), em dados.js. O vocabulário do overlay tem de ter estas e só estas.
export {FORCAS};
// Ordem do painel: a das maquetes (M3), por número de obrigações do lado da aplicação.
const ORDEM = ['dora', 'nis2', 'cra', 'aiact', 'rgpd', 'csa'];

// O js-yaml é o que o Docusaurus traz (dependência de @docusaurus/utils), como em src/plugins/ciclo-de-vida/extrair.js.
function carregarYaml(siteDir) {
  try {
    return createRequire(path.join(siteDir, 'package.json'))('js-yaml');
  } catch {
    throw new Error('Plugin cobertura: js-yaml não encontrado (usa o que o Docusaurus traz)');
  }
}

const bilingue = (v) => v && typeof v.pt === 'string' && typeof v.en === 'string';

// CELEX do ato principal → «Regulamento (UE) 2022/2554» / «Regulation (EU) 2022/2554» (setor 3, R ou L).
function referenciaCelex(celex) {
  const m = /^3(\d{4})([RL])(\d{4})$/.exec(celex || '');
  if (!m) return null;
  const num = `${m[1]}/${String(Number(m[3]))}`;
  return m[2] === 'R'
    ? {pt: `Regulamento (UE) ${num}`, en: `Regulation (EU) ${num}`}
    : {pt: `Diretiva (UE) ${num}`, en: `Directive (EU) ${num}`};
}

// aplicavel_desde é texto livre («2025-01-17», «18.10.2024 (art. 41.º …)», «2027-12-02 (anexo III) / 2028-08-02 (anexo I)»):
// contam todas as datas que lá estão, em AAAA-MM-DD ou D.M.AAAA. A ficha mostra a primeira e a última (aplicação faseada).
function datas(v) {
  if (v == null) return [];
  const s = String(v);
  const r = [];
  for (const m of s.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) r.push(`${m[1]}-${m[2]}-${m[3]}`);
  for (const m of s.matchAll(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g)) r.push(`${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`);
  return r;
}

export function lerCobertura(siteDir) {
  const yaml = carregarYaml(siteDir);
  const pasta = path.join(siteDir, 'docs/sbd-toe/002-cross-check-normativo');
  const erros = [];

  const overlay = yaml.load(fs.readFileSync(path.join(pasta, '_contextos-regulatorios.yaml'), 'utf8'));
  if (overlay?.schema !== ESQUEMA_OVERLAY) erros.push(`_contextos-regulatorios.yaml: schema «${overlay?.schema}», esperado «${ESQUEMA_OVERLAY}»`);
  const vocab = overlay?.vocabulario?.forca;
  const ids = Array.isArray(vocab) ? vocab.map((f) => f.id) : [];
  if (ids.join() !== FORCAS.join()) erros.push(`_contextos-regulatorios.yaml: vocabulario.forca é [${ids.join(', ')}], esperado [${FORCAS.join(', ')}]`);
  const forcas = (Array.isArray(vocab) ? vocab : []).map((f) => {
    if (!bilingue(f.nome) || !bilingue(f.descricao)) erros.push(`_contextos-regulatorios.yaml: força ${f.id} sem nome ou descrição PT e EN`);
    return {id: f.id, nome: f.nome, descricao: f.descricao};
  });
  const contextos = Array.isArray(overlay?.contextos) ? overlay.contextos : [];
  const acrescentos = Array.isArray(overlay?.acrescentos) ? overlay.acrescentos : [];

  const ficheiros = fs.readdirSync(path.join(pasta, '_matriz')).filter((f) => f.endsWith('.yaml')).sort();
  if (ficheiros.length === 0) erros.push('_matriz/: nenhuma matriz *.yaml');
  const regulamentos = [];
  for (const f of ficheiros) {
    const m = yaml.load(fs.readFileSync(path.join(pasta, '_matriz', f), 'utf8'));
    const onde = `_matriz/${f}`;
    if (m?.schema !== ESQUEMA_MATRIZ) { erros.push(`${onde}: schema «${m?.schema}», esperado «${ESQUEMA_MATRIZ}»`); continue; }
    if (typeof m.acto !== 'string' || typeof m.pasta !== 'string') erros.push(`${onde}: faltam «acto» ou «pasta»`);
    if (m.pasta && !fs.existsSync(path.join(pasta, m.pasta, '01-intro.md'))) erros.push(`${onde}: a pasta «${m.pasta}» não tem 01-intro.md`);
    if (!Array.isArray(m.itens) || m.itens.length === 0) { erros.push(`${onde}: «itens» vazio ou em falta`); continue; }

    const contagem = Object.fromEntries(FORCAS.map((k) => [k, 0]));
    const celex = {};
    let desde = null;
    let ate = null;
    for (const it of m.itens) {
      if (!it?.id) { erros.push(`${onde}: item sem id`); continue; }
      if (!(it.forca in contagem)) { erros.push(`${onde}: ${it.id} com força «${it.forca}» fora do vocabulário`); continue; }
      contagem[it.forca] += 1;
      if (it.acto_fonte) celex[it.acto_fonte] = (celex[it.acto_fonte] || 0) + 1;
      for (const d of datas(it.aplicavel_desde)) {
        if (!desde || d < desde) desde = d;
        if (!ate || d > ate) ate = d;
      }
    }
    // ato: o primeiro do contexto do overlay, se houver (os atos delegados vêm depois); sem contexto, todos os dos itens
    const ctx = contextos.find((c) => c.matriz === `_matriz/${f}`);
    const atos = ctx ? [[].concat(ctx.acto_fonte)[0]] : Object.keys(celex).sort();
    regulamentos.push({
      acto: m.acto,
      pasta: m.pasta,
      total: m.itens.length,
      contagem,
      referencias: atos.map(referenciaCelex).filter(Boolean),
      aplicacao: desde ? {desde, ate} : null,
      contexto: ctx
        ? {
            id: ctx.id,
            nome: bilingue(ctx.nome) ? ctx.nome : null,
            pisos: Array.isArray(ctx.pisos) ? ctx.pisos.length : 0,
            acrescentos: acrescentos.filter((a) => a.contexto === ctx.id).length,
          }
        : null,
    });
  }
  if (erros.length) throw new Error(`Plugin cobertura: ${erros.length} erro(s) nas matrizes do cross-check (o esquema mudou?).\n${erros.map((e) => `- ${e}`).join('\n')}`);

  regulamentos.sort((a, b) => (ORDEM.indexOf(a.acto) + 1 || 99) - (ORDEM.indexOf(b.acto) + 1 || 99) || a.acto.localeCompare(b.acto));
  return {forcas, regulamentos};
}

// Os JSON da língua do build: {acto: {ficheiro, json}}, com os corpos das linhas abertas ou (n76) o índice de capítulo e
// de papel (assets/cobertura/<acto>-indice.<lingua>.<hash>.json).
function jsonDaLingua(siteDir, lingua, tipo) {
  const dados = criarDados(siteDir);
  const out = {};
  for (const acto of dados.actos) {
    const json = JSON.stringify(tipo === 'indice' ? dados.indice(acto, lingua) : dados.corpos(acto, lingua));
    const hash = crypto.createHash('sha256').update(json).digest('hex').slice(0, 8);
    out[acto] = {ficheiro: `assets/cobertura/${acto}${tipo === 'indice' ? '-indice' : ''}.${lingua}.${hash}.json`, json};
  }
  return out;
}

// Fatia n77 (D7 a): por capítulo e por regulamento, as obrigações dentro do âmbito que lá chegam diretamente, por força,
// e as que só chegam por uma política, do mesmo índice da vista por capítulo (indices.js). Servem o bloco «Obrigações
// regulatórias a que este capítulo responde» das intros dos capítulos (<ObrigacoesCapitulo>). Ficam nos dados globais,
// recalculados em cada build, e não no MDX, pela mesma razão do índice: a cache do webpack não segue as user stories
// nem as políticas relevantes. {NN: {acto: {d: {força: n}, v: n}}}
function porCapitulo(siteDir) {
  const dados = criarDados(siteDir);
  const ix = criarIndices(siteDir, dados.regulamentos);
  const out = {};
  const de = (n, acto) => {
    out[n] = out[n] || {};
    return (out[n][acto] = out[n][acto] || {d: {}, v: 0});
  };
  for (const acto of dados.actos) {
    for (const it of dados.regulamentos[acto].itens) {
      if (it.forca === 'fora_de_ambito') continue;
      const {cd, cp} = ix.porObrigacao[it.id];
      for (const n of cd) { const c = de(n, acto); c.d[it.forca] = (c.d[it.forca] || 0) + 1; }
      for (const n of cp) de(n, acto).v += 1;
    }
  }
  return out;
}

export default function cobertura(context) {
  const {siteDir} = context;
  const pasta = path.join(siteDir, 'docs/sbd-toe/002-cross-check-normativo');
  const lingua = context.i18n.currentLocale === 'en' ? 'en' : 'pt';
  let corpos = {};
  let indices = {};
  return {
    name: 'sbd-cobertura',
    // n77 (D8 b): marca e mostra a linha do catálogo aberta por #req-<id> também nas navegações do cliente (cliente.js)
    getClientModules() {
      return [path.join(path.dirname(fileURLToPath(import.meta.url)), 'cliente.js')];
    },
    getPathsToWatch() {
      const manual = path.join(siteDir, 'docs/sbd-toe/010-sbd-manual');
      return [`${pasta}/_matriz/*.yaml`, `${pasta}/_contextos-regulatorios.yaml`, `${caminhos(siteDir).eurlex}/obrigacoes/*.json`,
        `${manual}/*/aplicacao-lifecycle.md`, `${manual}/*/policies-relevantes.md`, `${manual}/*/addon/*.md`];
    },
    async loadContent() {
      const content = lerCobertura(siteDir);
      corpos = jsonDaLingua(siteDir, lingua, 'corpos');
      indices = jsonDaLingua(siteDir, lingua, 'indice');
      const caminhosDe = (x) => Object.fromEntries(Object.entries(x).map(([a, c]) => [a, c.ficheiro]));
      return {...content, corpos: caminhosDe(corpos), indices: caminhosDe(indices), capitulos: porCapitulo(siteDir)};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
    // Os JSON saem como ficheiros do bundle do cliente: no build ficam em build/(en/)assets/cobertura/, e o servidor
    // de desenvolvimento serve-os da memória, como o resto do bundle.
    configureWebpack(config, isServer) {
      if (isServer) return {};
      return {
        plugins: [{
          apply(compiler) {
            const {Compilation, sources} = compiler.webpack;
            compiler.hooks.thisCompilation.tap('sbd-cobertura', (compilation) => {
              compilation.hooks.processAssets.tap({name: 'sbd-cobertura', stage: Compilation.PROCESS_ASSETS_STAGE_ADDITIONAL}, () => {
                for (const {ficheiro, json} of [...Object.values(corpos), ...Object.values(indices)]) compilation.emitAsset(ficheiro, new sources.RawSource(json));
              });
            });
          },
        }],
      };
    },
  };
}
