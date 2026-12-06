// src/components/Praticante/index.tsx
// Blocos de interface das páginas do praticante (n56 «Pimpup», maquetes M4, M5 e M7; fatia n63). O plugin rehype
// src/plugins/paineis põe-nos nas páginas de papel, nas 14 checklists e nas 39 políticas, e src/theme/MDXComponents
// regista-os; o índice das políticas entra pelo wrap de src/theme/DocCardList. Os dados vêm dos plugins locais,
// calculados no build: sbd-ciclo-de-vida (histórias por papel e capítulo, a mesma conta do Mapa) e sbd-politicas
// (capítulos que citam cada política, das páginas policies-relevantes). Nada se guarda no browser.
// Estilos em src/css/custom.css §16.
import React, {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useDoc, useDocById} from '@docusaurus/plugin-content-docs/client';
import {usePluralForm} from '@docusaurus/theme-common';
import {chapters, chapterTitle} from '@site/src/components/DocEyebrow';

type Mapa = {capitulos: string[]; porPapel: Record<string, Record<string, number>>};
type Politica = {n: string; grupo: string | null; capitulos: string[]};
type Politicas = {politicas: Record<string, Politica>};

const slugDoCapitulo: Record<string, string> = Object.fromEntries(Object.entries(chapters).map(([slug, n]) => [n, slug]));
const urlPoliticasDoCapitulo = (n: string) => `/sbd-toe/sbd-manual/${slugDoCapitulo[n]}/policies-relevantes`;

function useNumero() {
  const {i18n} = useDocusaurusContext();
  const fmt = new Intl.NumberFormat(i18n.currentLocale === 'en' ? 'en-GB' : 'pt-PT');
  return (n: number) => fmt.format(n);
}

// ---------------------------------------------------------------- Papéis (M5)

// Tira dos 14 capítulos com o número de histórias em que o papel aparece (num momento da tabela SDLC, pela voz ou
// como responsável: a conta do Mapa com ?papel=…&cap=…), e a ligação ao Mapa já filtrado pelo papel.
export function FichaPapel({papel}: {papel: string}): ReactNode {
  const {capitulos, porPapel} = usePluginData('sbd-ciclo-de-vida') as Mapa;
  const num = useNumero();
  const conta = porPapel[papel] ?? {};
  const ns = capitulos.map((c) => conta[c] ?? 0);
  const max = Math.max(0, ...ns);
  const total = ns.reduce((a, b) => a + b, 0);
  return (
    <div className="sl-papel">
      <p className="sl-papel__rotulo" id={`sl-papel-tira-${papel}`}>
        {translate({id: 'praticante.papel.tira.titulo', message: 'Histórias por capítulo em que o papel aparece (Mapa do ciclo de vida)'})}
      </p>
      <ol className="sl-papel-tira" aria-labelledby={`sl-papel-tira-${papel}`}>
        {capitulos.map((c, i) => {
          const n = ns[i];
          const rotulo = translate(
            {id: 'praticante.papel.tira.capitulo', message: 'Cap. {cap}, {titulo}: {n}', description: 'Célula da tira de capítulos na página de papel: número do capítulo, título e número de histórias'},
            {cap: c, titulo: chapterTitle(c), n: num(n)},
          );
          const nivel = n === 0 ? '0' : n >= 0.75 * max ? '3' : '2';
          const dentro = (
            <>
              <span className="sl-papel-tira__cap" aria-hidden="true">{c}</span>
              <b aria-hidden="true">{num(n)}</b>
            </>
          );
          return (
            <li key={c} className={`sl-papel-tira__item sl-papel-tira--${nivel}`}>
              {n ? (
                <Link to={`/ciclo-de-vida?papel=${papel}&cap=${c}`} aria-label={rotulo} title={rotulo}>{dentro}</Link>
              ) : (
                <span role="img" aria-label={rotulo} title={rotulo}>{dentro}</span>
              )}
            </li>
          );
        })}
      </ol>
      <p className="sl-papel__acoes">
        {total ? (
          <Link className="sl-botao sl-botao--primario" to={`/ciclo-de-vida?papel=${papel}`}>
            {translate({id: 'praticante.papel.mapa', message: 'Ver as minhas histórias no Mapa →'})}
          </Link>
        ) : (
          <span className="sl-papel__nenhuma">
            {translate({id: 'praticante.papel.semHistorias', message: 'No Mapa do ciclo de vida, nenhuma história tem este papel na sua faixa. As ligações escritas nesta página mantêm-se.'})}
          </span>
        )}
        <a className="sl-botao" href="#atividades-por-capítulo">
          {translate({id: 'praticante.papel.atividades', message: 'Atividades por capítulo'})}
        </a>
      </p>
    </div>
  );
}

// ---------------------------------------------------------------- Checklists (M7, P-12)

// Linha por cima da lista de referência: as contagens tiradas do texto dos itens e a impressão (versão limpa só por
// CSS, @media print em custom.css §16b). Não há caixas, progresso nem estado.
export function ChecklistResumo({itens, niveis, requisitos}: {itens: string; niveis: string; requisitos: string}): ReactNode {
  const num = useNumero();
  const partes = [
    translate({id: 'praticante.checklist.itens', message: '{n} itens'}, {n: num(Number(itens))}),
    Number(niveis) > 0 &&
      translate({id: 'praticante.checklist.niveis', message: '{n} com nível no texto', description: 'Itens da checklist cujo texto já diz o nível, «(L3)»'}, {n: num(Number(niveis))}),
    Number(requisitos) > 0 &&
      translate({id: 'praticante.checklist.requisitos', message: '{n} com requisito', description: 'Itens da checklist cujo texto já cita um requisito, «(`DEP-001`)»'}, {n: num(Number(requisitos))}),
  ].filter(Boolean) as string[];
  return (
    <p className="sl-ckl-resumo">
      <span>{partes.join(' · ')}</span>
      <button type="button" className="sl-botao" onClick={() => window.print()}>
        {translate({id: 'praticante.checklist.imprimir', message: 'Versão para imprimir'})}
      </button>
    </p>
  );
}

// ---------------------------------------------------------------- Políticas (M4)

// P-10 · índice das secções da política; as fichas (os H2 da página) vêm do plugin rehype.
export function IndiceSeccoes({children}: {children: ReactNode}): ReactNode {
  return (
    <nav className="sl-fichas" aria-label={translate({id: 'praticante.indiceSeccoes', message: 'Secções desta página'})}>
      {children}
    </nav>
  );
}

function CapitulosQueCitam({capitulos}: {capitulos: string[]}): ReactNode {
  return (
    <ul className="sl-pol-caps">
      {capitulos.map((c) => (
        <li key={c}>
          <Link to={urlPoliticasDoCapitulo(c)}>
            <span>§{c}</span> {chapterTitle(c)}
          </Link>
        </li>
      ))}
    </ul>
  );
}

// P-08 · ficha no topo da política: o número e a descrição à esquerda; à direita, os capítulos que a citam nas suas
// páginas «Políticas», cada um com ligação a essa página.
export function FichaPolitica({id}: {id: string}): ReactNode {
  const {politicas} = usePluginData('sbd-politicas') as Politicas;
  const {metadata} = useDoc();
  const p = politicas[id];
  if (!p) return null;
  return (
    <div className="sl-ficha sl-ficha--politica">
      <div className="sl-ficha__principal">
        <p className="sl-ficha__acto">{translate({id: 'praticante.politica.numero', message: 'Política {n}'}, {n: p.n})}</p>
        {metadata.description && <p className="sl-ficha__desc">{metadata.description}</p>}
      </div>
      <dl className="sl-ficha__meta">
        <dt>{translate({id: 'praticante.politica.citadaEm', message: 'Citada em', description: 'Ficha da política: capítulos cujas páginas «Políticas» a citam'})}</dt>
        <dd>
          {p.capitulos.length ? (
            <CapitulosQueCitam capitulos={p.capitulos} />
          ) : (
            translate({id: 'praticante.politica.semCapitulos', message: 'Nenhuma página «Políticas» de capítulo a cita.'})
          )}
        </dd>
      </dl>
    </div>
  );
}

type ItemCartao = {type: string; href?: string; label?: string; docId?: string; items?: ItemCartao[]};

const idDaPolitica = (href: string) => href.replace(/\/$/, '').split('/').pop() ?? '';

function CartaoPolitica({item, p}: {item: ItemCartao; p: Politica | undefined}): ReactNode {
  const doc = useDocById(item.docId ?? undefined);
  return (
    <li className="sl-pol-cartao">
      <Link to={item.href!}>
        {p && <span className="sl-pol-cartao__n">{p.n}</span>}
        <strong>{item.label}</strong>
        {doc?.description && <span className="sl-pol-cartao__desc" title={doc.description}>{doc.description}</span>}
        {p?.capitulos.length ? <span className="sl-pol-cartao__caps">{p.capitulos.map((c) => `§${c}`).join(' · ')}</span> : null}
      </Link>
    </li>
  );
}

// Índice das políticas (/sbd-toe/assets/policies): a grelha de cartões, filtrável pelos capítulos que as citam.
// O filtro só muda a vista; não vai para o URL nem fica guardado.
export function IndicePoliticas({items}: {items: ItemCartao[]}): ReactNode {
  const {politicas} = usePluginData('sbd-politicas') as Politicas;
  const num = useNumero();
  const {selectMessage} = usePluralForm();
  const [cap, setCap] = useState('');
  // os grupos da sidebar (Risco, Design & Análise, …), cada um com as suas políticas; uma política fora de grupo fica
  // num grupo sem título
  const ligacoes = (lista: ItemCartao[]) =>
    lista.filter((it) => it.type === 'link' && it.href).map((it) => ({it, p: politicas[idDaPolitica(it.href!)]}));
  const grupos = [
    {rotulo: '', linhas: ligacoes(items)},
    ...items.filter((it) => it.type === 'category').map((g) => ({rotulo: g.label ?? '', linhas: ligacoes(g.items ?? [])})),
  ].filter((g) => g.linhas.length);
  const todas = grupos.flatMap((g) => g.linhas);
  const caps = [...new Set(todas.flatMap(({p}) => p?.capitulos ?? []))].sort();
  const cita = (c: string) => ({p}: {p: Politica | undefined}) => !!p?.capitulos.includes(c);
  const visiveis = cap ? todas.filter(cita(cap)) : todas;
  return (
    <div className="sl-pol-indice">
      <div className="sl-pol-filtro" role="group" aria-label={translate({id: 'praticante.indicePoliticas.filtro', message: 'Filtrar por capítulo'})}>
        <span className="sl-pol-filtro__rotulo" aria-hidden="true">
          {translate({id: 'praticante.indicePoliticas.filtro', message: 'Filtrar por capítulo'})}
        </span>
        <button type="button" aria-pressed={!cap} onClick={() => setCap('')}>
          {translate({id: 'praticante.indicePoliticas.todas', message: 'Todas'})} <span>{num(todas.length)}</span>
        </button>
        {caps.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cap === c}
            title={chapterTitle(c)}
            aria-label={`§${c} ${chapterTitle(c)} (${num(todas.filter(cita(c)).length)})`}
            onClick={() => setCap(c)}>
            §{c} <span>{num(todas.filter(cita(c)).length)}</span>
          </button>
        ))}
      </div>
      <p className="sl-pol-estado" aria-live="polite">
        {cap
          ? selectMessage(
              visiveis.length,
              translate(
                {
                  id: 'praticante.indicePoliticas.estadoCapitulo',
                  message: 'Uma política citada no Capítulo {cap}, {titulo}|{n} políticas citadas no Capítulo {cap}, {titulo}',
                  description: 'Índice das políticas filtrado por capítulo (formas do plural separadas por «|»)',
                },
                {n: num(visiveis.length), cap, titulo: chapterTitle(cap)},
              ),
            )
          : translate({id: 'praticante.indicePoliticas.estado', message: '{n} políticas'}, {n: num(todas.length)})}
      </p>
      {grupos.map((g) => {
        const linhas = cap ? g.linhas.filter(cita(cap)) : g.linhas;
        if (!linhas.length) return null;
        return (
          <section key={g.rotulo || '-'} className="sl-pol-grupo">
            {g.rotulo && (
              <h2 className="sl-pol-grupo__titulo">
                {g.rotulo} <span>{num(linhas.length)}</span>
              </h2>
            )}
            <ul className="sl-pol-grelha">
              {linhas.map(({it, p}) => (
                <CartaoPolitica key={it.href} item={it} p={p} />
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
