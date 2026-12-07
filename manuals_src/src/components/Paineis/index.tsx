// src/components/Paineis/index.tsx
// Blocos de interface das portas de entrada (n56 «Pimpup», maquetes M1 e M3; fatia n62). O plugin rehype
// src/plugins/paineis põe-nos nas páginas (TL;DR, entrada do cross-check, introduções dos regulamentos) e
// src/theme/MDXComponents regista-os. Os números vêm dos dados globais dos plugins locais, calculados no build:
// sbd-factos (capítulos, políticas), sbd-cobertura (regulamentos e obrigações por força, das matrizes _matriz/*.yaml)
// e sbd-ciclo-de-vida (user stories). Estilos em src/css/custom.css §15.
import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {usePluralForm} from '@docusaurus/theme-common';
import {useDoc, useDocsSidebar} from '@docusaurus/plugin-content-docs/client';

type Bilingue = {pt: string; en: string};
type Forca = {id: string; nome: Bilingue; descricao: Bilingue};
type Regulamento = {
  acto: string;
  pasta: string;
  total: number;
  contagem: Record<string, number>;
  referencias: Bilingue[];
  aplicacao: {desde: string; ate: string} | null;
  contexto: {id: string; nome: Bilingue | null; pisos: number; acrescentos: number} | null;
};
type Cobertura = {forcas: Forca[]; regulamentos: Regulamento[]};

// Nomes curtos dos atos: nomes próprios, iguais em PT e EN (como nas sidebars do cross-check e nas maquetes).
const NOMES: Record<string, string> = {
  dora: 'DORA', nis2: 'NIS2', cra: 'CRA', aiact: 'AI Act', rgpd: 'GDPR', csa: 'ENISA / CSA',
};

function useIdioma(): 'pt' | 'en' {
  const {i18n} = useDocusaurusContext();
  return i18n.currentLocale === 'en' ? 'en' : 'pt';
}

function useNumero() {
  const {i18n} = useDocusaurusContext();
  const fmt = new Intl.NumberFormat(i18n.currentLocale === 'en' ? 'en-GB' : 'pt-PT');
  return (n: number) => fmt.format(n);
}

// ---------------------------------------------------------------- TL;DR

// P-02 · Faixa de factos (M1): números contados no build, em mono maiúsculo, separados por linhas.
export function FaixaFactos(): ReactNode {
  const factos = usePluginData('sbd-factos') as {capitulos: number; politicas: number};
  const cobertura = usePluginData('sbd-cobertura') as Cobertura;
  const mapa = usePluginData('sbd-ciclo-de-vida') as {historias: number};
  const num = useNumero();
  const itens: [ReactNode, string][] = [
    [num(factos.capitulos), translate({id: 'paineis.factos.capitulos', message: 'capítulos', description: 'Faixa de factos do TL;DR: «15 capítulos»'})],
    [num(mapa.historias), translate({id: 'paineis.factos.historias', message: 'user stories', description: 'Faixa de factos do TL;DR: «273 user stories»'})],
    [num(factos.politicas), translate({id: 'paineis.factos.politicas', message: 'políticas', description: 'Faixa de factos do TL;DR: «39 políticas»'})],
    [num(cobertura.regulamentos.length), translate({id: 'paineis.factos.regulamentos', message: 'regulamentos', description: 'Faixa de factos do TL;DR: «6 regulamentos»'})],
    ['L1–L3', translate({id: 'paineis.factos.proporcional', message: 'proporcional', description: 'Faixa de factos do TL;DR: «L1–L3 proporcional»'})],
  ];
  return (
    <ul className="sl-factos" aria-label={translate({id: 'paineis.factos.ariaLabel', message: 'O SbD-ToE em números'})}>
      {itens.map(([n, rotulo]) => (
        <li key={rotulo}><b>{n}</b> {rotulo}</li>
      ))}
    </ul>
  );
}

type Tipo = 'basilar' | 'operacional' | 'organizacional';
// Os mesmos tipos do Índice do Manual e da grelha da página inicial (ChapterGrid).
const tipoDoCapitulo = (n: string): Tipo => (n <= '04' ? 'basilar' : n <= '12' ? 'operacional' : 'organizacional');

// Tipo do capítulo no cartão do TL;DR (M1: «Basilar», «Operacional», «Organizacional»).
export function TipoCapitulo({n}: {n: string}): ReactNode {
  const tipo = tipoDoCapitulo(n);
  const rotulos: Record<Tipo, string> = {
    basilar: translate({id: 'manualIndex.type.basilar.label', message: 'Basilar'}),
    operacional: translate({id: 'manualIndex.type.operacional.label', message: 'Operacional'}),
    organizacional: translate({id: 'manualIndex.type.organizacional.label', message: 'Organizacional'}),
  };
  return <p className={clsx('sl-tldr-tipo', `sl-tldr-tipo--${tipo}`)}>{rotulos[tipo]}</p>;
}

// ---------------------------------------------------------------- Cross-check

function percentagem(n: number, total: number): string {
  return `${((100 * n) / total).toFixed(2)}%`;
}

// P-09 · Barra de cobertura empilhada: um segmento por força, com a contagem no title e no aria-label da barra.
function BarraCobertura({r, forcas}: {r: Regulamento; forcas: Forca[]}): ReactNode {
  const idioma = useIdioma();
  const num = useNumero();
  const resumo = forcas
    .filter((f) => r.contagem[f.id])
    .map((f) => `${f.nome[idioma]}: ${num(r.contagem[f.id])}`)
    .join(', ');
  return (
    <div
      className="sl-cob-barra"
      role="img"
      aria-label={translate(
        {id: 'paineis.cobertura.barra.ariaLabel', message: '{nome}, {total} obrigações. {resumo}'},
        {nome: NOMES[r.acto] ?? r.acto, total: num(r.total), resumo},
      )}>
      {forcas.map((f) =>
        r.contagem[f.id] ? (
          <span
            key={f.id}
            className={`sl-cob-seg sl-cob--${f.id}`}
            style={{width: percentagem(r.contagem[f.id], r.total)}}
            title={`${f.nome[idioma]}: ${num(r.contagem[f.id])}`}
          />
        ) : null,
      )}
    </div>
  );
}

function Contagens({r, forcas}: {r: Regulamento; forcas: Forca[]}): ReactNode {
  const idioma = useIdioma();
  const num = useNumero();
  return (
    <p className="sl-cob-nums">
      {forcas
        .filter((f) => r.contagem[f.id])
        .map((f, i) => (
          <React.Fragment key={f.id}>
            {i > 0 && <span aria-hidden="true"> · </span>}
            <span className="sl-cob-num">
              <i className={`sl-cob-sw sl-cob--${f.id}`} aria-hidden="true" />
              <b>{num(r.contagem[f.id])}</b> {f.nome[idioma].toLowerCase()}
            </span>
          </React.Fragment>
        ))}
    </p>
  );
}

function urlRegulamento(pasta: string): string {
  return `/sbd-toe/cross-check-normativo/${pasta}/intro`;
}

function totalObrigacoes(n: string): string {
  return translate({id: 'paineis.cobertura.total', message: '{n} obrigações', description: 'Número de obrigações de um regulamento no painel de cobertura'}, {n});
}

// M3 · Painel de cobertura da entrada do cross-check: legenda das cinco forças e uma linha por regulamento.
export function PainelCobertura(): ReactNode {
  const {forcas, regulamentos} = usePluginData('sbd-cobertura') as Cobertura;
  const idioma = useIdioma();
  const num = useNumero();
  const total = regulamentos.reduce((s, r) => s + r.total, 0);
  return (
    <div className="sl-cobertura">
      <p className="sl-eyebrow">
        <span>{translate({id: 'paineis.cobertura.titulo', message: 'Cobertura por regulamento'})}</span>
      </p>
      <p className="sl-cob-lead">
        {translate(
          {id: 'paineis.cobertura.lead', message: '{total} obrigações em {n} regulamentos, contadas no build nas matrizes de cobertura.'},
          {total: num(total), n: num(regulamentos.length)},
        )}
      </p>
      <ul className="sl-cob-legenda" aria-label={translate({id: 'paineis.cobertura.legenda', message: 'Legenda'})}>
        {forcas.map((f) => (
          <li key={f.id} title={f.descricao[idioma]}>
            <i className={`sl-cob-sw sl-cob--${f.id}`} aria-hidden="true" />
            {f.nome[idioma]}
          </li>
        ))}
      </ul>
      <ul className="sl-cob-linhas">
        {regulamentos.map((r) => (
          <li key={r.acto} className="sl-cob-linha">
            <Link className="sl-cob-nome" to={urlRegulamento(r.pasta)}>{NOMES[r.acto] ?? r.acto}</Link>
            <BarraCobertura r={r} forcas={forcas} />
            <span className="sl-cob-total">{totalObrigacoes(num(r.total))}</span>
            <Contagens r={r} forcas={forcas} />
          </li>
        ))}
      </ul>
    </div>
  );
}

type ItemSidebar = {type: string; label?: string; href?: string; docId?: string; items?: ItemSidebar[]};
type Pagina = {href: string; label: string; atual: boolean};

// As páginas do regulamento, pela ordem da sidebar (autogenerated): a categoria cuja ligação é a página atual (a
// «Introdução» de cada regulamento é, em regra, a página da categoria) ou que a tem como item, e as páginas dela.
function usePaginasDoRegulamento(): Pagina[] {
  const sidebar = useDocsSidebar();
  const {metadata} = useDoc();
  const intro = translate({id: 'paineis.ficha.introducao', message: 'Introdução', description: 'Ficha do regulamento: a página «Introdução» do regulamento'});
  const procurar = (itens: ItemSidebar[]): Pagina[] | null => {
    for (const it of itens) {
      if (it.type !== 'category') continue;
      const links = (it.items || []).filter((x) => x.type === 'link' && x.href);
      if (it.href === metadata.permalink) {
        return [{href: it.href, label: intro, atual: true}, ...links.map((x) => ({href: x.href!, label: x.label ?? '', atual: false}))];
      }
      // sem página de categoria (ENISA/CSA): a «Introdução» é um dos itens
      if (links.some((x) => x.docId === metadata.id)) {
        return links.map((x) => {
          const atual = x.docId === metadata.id;
          return {href: x.href!, label: atual ? intro : x.label ?? '', atual};
        });
      }
      const dentro = procurar(it.items || []);
      if (dentro) return dentro;
    }
    return null;
  };
  return (sidebar && procurar(sidebar.items as ItemSidebar[])) || [];
}

// P-08 · Ficha do regulamento no topo de cada «Introdução» (M3): o ato e a cobertura à esquerda, os metadados à direita.
export function FichaRegulamento({pasta}: {pasta: string}): ReactNode {
  const {forcas, regulamentos} = usePluginData('sbd-cobertura') as Cobertura;
  const {metadata} = useDoc();
  const paginas = usePaginasDoRegulamento();
  const idioma = useIdioma();
  const num = useNumero();
  const r = regulamentos.find((x) => x.pasta === pasta);
  if (!r) return null;
  const aplicacao = r.aplicacao
    ? r.aplicacao.desde === r.aplicacao.ate
      ? r.aplicacao.desde
      : `${r.aplicacao.desde} → ${r.aplicacao.ate}`
    : null;
  return (
    <div className="sl-ficha">
      <div className="sl-ficha__principal">
        <p className="sl-ficha__acto">{NOMES[r.acto] ?? r.acto}</p>
        <p className="sl-ficha__ref">{r.referencias.map((x) => x[idioma]).join(' · ')}</p>
        {metadata.description && <p className="sl-ficha__desc">{metadata.description}</p>}
        <BarraCobertura r={r} forcas={forcas} />
        <Contagens r={r} forcas={forcas} />
        {paginas.length > 1 && (
          <nav className="sl-fichas" aria-label={translate({id: 'paineis.ficha.paginas', message: 'Páginas deste regulamento'})}>
            {paginas.map((p, i) => (
              <Link key={p.href} to={p.href} aria-current={p.atual ? 'page' : undefined}>
                <span>{i + 1}</span> {p.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
      <dl className="sl-ficha__meta">
        {r.contexto?.nome && (
          <>
            <dt>{translate({id: 'paineis.ficha.aplicaSe', message: 'Aplica-se a'})}</dt>
            <dd>{r.contexto.nome[idioma]}</dd>
          </>
        )}
        {aplicacao && (
          <>
            <dt>{translate({id: 'paineis.ficha.aplicacao', message: 'Aplicação', description: 'Primeira e última data de aplicação das obrigações da matriz'})}</dt>
            <dd>{aplicacao}</dd>
          </>
        )}
        <dt>{translate({id: 'paineis.ficha.obrigacoes', message: 'Obrigações'})}</dt>
        <dd>{num(r.total)}</dd>
        {r.contexto && (
          <>
            <dt>{translate({id: 'paineis.ficha.pisos', message: 'Pisos'})}</dt>
            <dd>{num(r.contexto.pisos)}</dd>
            <dt>{translate({id: 'paineis.ficha.acrescentos', message: 'Acrescentos'})}</dt>
            <dd>{num(r.contexto.acrescentos)}</dd>
            <dt>{translate({id: 'paineis.ficha.contexto', message: 'Contexto'})}</dt>
            <dd><code>{r.contexto.id}</code></dd>
          </>
        )}
      </dl>
    </div>
  );
}

// ---------------------------------------------------------------- Intros dos capítulos (fatia n77)

type PorCapitulo = Record<string, Record<string, {d: Record<string, number>; v: number}>>;

function urlCobertura(r: Regulamento, cap: string): string {
  const pagina = r.acto === 'csa' ? 'cobertura' : 'requisitos-aplicaveis';
  return `/sbd-toe/cross-check-normativo/${r.pasta}/${pagina}?vista=capitulo&cap=${cap}#cobertura`;
}

// D7 a · «Obrigações regulatórias a que este capítulo responde» na intro de cada capítulo (proposta do n74 §3.3): uma
// linha por regulamento com obrigações dentro do âmbito neste capítulo, com a mini-barra das diretas por força, o número
// de diretas e o das que só chegam por uma política; o nome abre a secção #cobertura do regulamento já na vista por
// capítulo, filtrada por este. Os números vêm de sbd-cobertura (src/plugins/cobertura/index.js, porCapitulo).
export function ObrigacoesCapitulo({cap}: {cap: string}): ReactNode {
  const {forcas, regulamentos, capitulos} = usePluginData('sbd-cobertura') as Cobertura & {capitulos: PorCapitulo};
  const idioma = useIdioma();
  const num = useNumero();
  const doCap = capitulos[cap] || {};
  const linhas = regulamentos
    .map((r) => {
      const c = doCap[r.acto] || {d: {}, v: 0};
      const d = forcas.map((f) => [f, c.d[f.id] || 0] as const).filter(([, n]) => n);
      return {r, d, diretas: d.reduce((s, [, n]) => s + n, 0), via: c.v};
    })
    .filter((l) => l.diretas + l.via > 0);
  const diretas = linhas.reduce((s, l) => s + l.diretas, 0);
  const via = linhas.reduce((s, l) => s + l.via, 0);
  const {selectMessage} = usePluralForm();
  if (!linhas.length) {
    return (
      <p className="sl-capb-vazio">
        {translate({id: 'paineis.capitulo.vazio', message: 'Nenhuma obrigação dentro do âmbito das matrizes do cross-check cita este capítulo.'})}
      </p>
    );
  }
  return (
    <>
      <p>
        {/* os totais vão no texto, por extenso, e a parte da política sai quando é 0 (a coluna também) */}
        {diretas > 0
          ? selectMessage(
              diretas,
              translate(
                {
                  id: 'paineis.capitulo.leadDiretas',
                  message:
                    '{n} obrigação dentro do âmbito das matrizes do cross-check cita directamente um requisito, uma user story ou uma página deste capítulo|{n} obrigações dentro do âmbito das matrizes do cross-check citam directamente um requisito, uma user story ou uma página deste capítulo',
                  description: 'Intro de capítulo, bloco das obrigações regulatórias: as obrigações directas (singular|plural), sem ponto final',
                },
                {n: num(diretas)},
              ),
            )
          : translate({
              id: 'paineis.capitulo.leadSemDiretas',
              message: 'Nenhuma obrigação dentro do âmbito das matrizes do cross-check cita directamente este capítulo',
              description: 'Intro de capítulo, bloco das obrigações regulatórias: quando não há obrigações directas, sem ponto final',
            })}
        {via > 0 &&
          '; ' +
            selectMessage(
              via,
              translate(
                {
                  id: 'paineis.capitulo.leadVia',
                  message:
                    '{n} chega-lhe só através de uma política das «Políticas relevantes»|{n} chegam-lhe só através de uma política das «Políticas relevantes»',
                  description: 'Intro de capítulo, bloco das obrigações regulatórias: as obrigações via política (singular|plural), a seguir a «;»',
                },
                {n: num(via)},
              ),
            )}
        {'. '}
        {translate({
          id: 'paineis.capitulo.leadFiltro',
          message: 'Cada nome abre a página do regulamento já filtrada por este capítulo.',
          description: 'Intro de capítulo, bloco das obrigações regulatórias: a frase final do parágrafo de abertura',
        })}
      </p>
      <div className="sl-capb-tabw">
        <table className="sl-capb-tab" role="table">
          <thead role="rowgroup">
            <tr role="row">
              <th scope="col" role="columnheader">{translate({id: 'paineis.capitulo.regulamento', message: 'Regulamento'})}</th>
              <th scope="col" role="columnheader" className="sl-capb-forca">{translate({id: 'paineis.capitulo.porForca', message: 'Por força (diretas)'})}</th>
              <th scope="col" role="columnheader" className="sl-capb-n">{translate({id: 'paineis.capitulo.diretas', message: 'Diretas'})}</th>
              {via > 0 && <th scope="col" role="columnheader" className="sl-capb-n">{translate({id: 'paineis.capitulo.via', message: 'Via política'})}</th>}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {linhas.map(({r, d, diretas: n, via: v}) => {
              const resumo = d.map(([f, k]) => `${num(k)} ${f.nome[idioma].toLowerCase()}`).join(' · ');
              return (
                <tr key={r.acto} role="row">
                  <th scope="row" role="rowheader"><Link to={urlCobertura(r, cap)}>{NOMES[r.acto] ?? r.acto}</Link></th>
                  <td role="cell" className="sl-capb-forca">
                    {n > 0 && (
                      <span className="sl-cb-mini sl-capb-mini" role="img" aria-label={resumo}>
                        {d.map(([f, k]) => <span key={f.id} className={`sl-cob--${f.id}`} style={{flex: k}} title={`${f.nome[idioma]}: ${num(k)}`} />)}
                      </span>
                    )}
                    <span className="sl-capb-nums" aria-hidden={n > 0 ? 'true' : undefined}>{n > 0 ? resumo : '—'}</span>
                  </td>
                  <td role="cell" className="sl-capb-n">{num(n)}</td>
                  {via > 0 && <td role="cell" className="sl-capb-n">{num(v)}</td>}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="sl-capb-nota">
        {translate({
          id: 'paineis.capitulo.nota',
          message: 'Uma obrigação pode estar em vários capítulos. «Apoia evidência» não conta como cobertura. Fora de âmbito não entra.',
          description: 'Intro de capítulo, bloco das obrigações regulatórias: a nota por baixo da tabela',
        })}
      </p>
    </>
  );
}
