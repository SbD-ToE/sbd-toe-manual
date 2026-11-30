// src/components/Cobertura/index.tsx
// <CoberturaRegulamento>: a secção #cobertura dos «Requisitos aplicáveis» redesenhada (fatia n75; proposta do n74 §2,
// decisão d69). O passo rehype src/plugins/cobertura/rehype.js põe-na no lugar das três listas do gerador, com as
// linhas fechadas do regulamento em `resumo` (ficam no HTML); o corpo de cada linha vem do JSON do regulamento na
// língua da página (src/plugins/cobertura/index.js), pedido uma vez, quando se abre a primeira linha (D9 b).
// - A barra das cinco forças é o filtro (botões com aria-pressed); fora de âmbito começa desligado, com a contagem à vista.
// - Uma lista só, agrupada por ato e artigo (2.º nível só no anexo do Reg. de Execução 2024/2690), com a mini-barra e
//   «N / M» quando há filtro.
// - O estado vai para o URL (?forca=…); #cobre, #lacuna e #fora-de-ambito ligam o filtro equivalente, e
//   #<id-da-obrigação> abre a linha. #forca é a barra.
// Fatia n76 (D4 a, D5 R2 com recurso): uma segunda vista, «Por capítulo do Manual» (grupos 00–14 com as diretas primeiro e
// «Também via política» à parte, e «Sem capítulo» no fim), o menu Capítulo e o filtro «Sou…», que se combinam com as
// duas vistas. O índice de capítulo e de papel vem de outro JSON do regulamento, pedido ao carregar a página; o estado
// vai para o URL (?vista=capitulo&cap=07&papel=…). A vista por capítulo só se desenha no browser: o HTML do build fica
// com a vista por artigo, como na s1.
// Estilos em src/css/custom.css §18.
import React, {type ReactNode, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {usePluralForm} from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useIsBrowser from '@docusaurus/useIsBrowser';
import {usePluginData} from '@docusaurus/useGlobalData';
import {useHistory, useLocation} from '@docusaurus/router';

type Bilingue = {pt: string; en: string};
type Etiqueta = {l: string; m?: 1; c?: string};
type Linha = {id: string; f: string; ref: string; tit: string; forma: Etiqueta[]};
type Grupo = {k: string; ato?: string; nome: string; tit: string; linhas?: Linha[]; sub?: Grupo[]};
type Resumo = {acto: string; total: number; contagem: Record<string, number>; excluidas: number; grupos: Grupo[]};
type Resposta = {u: string | null; l: string; m?: 1; c?: string; q?: string; s?: 'espelho' | 'acrescento'};
type Corpo = {
  dever?: string;
  cond?: string;
  praz?: string;
  tx: {n: 'pt' | 'a' | 'b' | 'c'; t?: string; rot?: string};
  eur: string;
  resp: Resposta[];
  falta?: string;
  ronda?: string;
  nota?: string;
  fora?: string;
};
type DadosPlugin = {forcas: {id: string; nome: Bilingue; descricao: Bilingue}[]; corpos: Record<string, string>; indices: Record<string, string>};
// o índice de capítulo e de papel (src/plugins/cobertura/dados.js, indice): cd os capítulos diretos, cp os que só chegam
// por uma política, p os papéis (R2 com recurso) e po a origem ('u' user story, 'c' catálogo do requisito)
type Lugar = {cd: string[]; cp: string[]; p?: string[]; po?: 'u' | 'c'};
type Indice = {cap: Record<string, string>; pap: {id: string; nome: string}[]; l: Record<string, Lugar>};
type Vista = 'artigo' | 'capitulo';
type Estado = {vista: Vista; cap: string; papel: string; forcas: string[]};

const FORCAS = ['cobre', 'parcial', 'apoia_evidencia', 'lacuna', 'fora_de_ambito'];
const POR_OMISSAO = FORCAS.slice(0, 4); // fora de âmbito desligado (D3 a)
// as âncoras das três listas do gerador e o filtro que ligam (proposta §3.2)
const ANCORAS: Record<string, string[]> = {
  cobre: ['cobre', 'apoia_evidencia'],
  lacuna: ['parcial', 'lacuna'],
  'fora-de-ambito': ['fora_de_ambito'],
};
const CORTE = 600; // acima disto, o texto oficial mostra os primeiros 600 caracteres e o resto num «Ver o texto completo»

const SEM = '-'; // o grupo «Sem capítulo» da vista por capítulo
const prefixoCap = (c: string) => (c === SEM ? 'c-sem-' : `c${c}-`);

const linhasDe = (g: Grupo): Linha[] => [...(g.linhas || []), ...(g.sub || []).flatMap(linhasDe)];

const OMISSAO: Estado = {vista: 'artigo', cap: '', papel: '', forcas: POR_OMISSAO};

function lerEstado(search: string): Estado {
  const q = new URLSearchParams(search);
  const v = q.get('forca');
  return {
    vista: q.get('vista') === 'capitulo' ? 'capitulo' : 'artigo',
    cap: /^\d\d$/.test(q.get('cap') || '') ? q.get('cap')! : '',
    papel: /^[a-z0-9-]+$/.test(q.get('papel') || '') ? q.get('papel')! : '',
    forcas: v == null ? POR_OMISSAO : FORCAS.filter((f) => v.split(',').includes(f)),
  };
}

function useIdioma(): 'pt' | 'en' {
  const {i18n} = useDocusaurusContext();
  return i18n.currentLocale === 'en' ? 'en' : 'pt';
}

// ---------------------------------------------------------------- peças

function MiniBarra({linhas, nomes}: {linhas: Linha[]; nomes: Record<string, string>}): ReactNode {
  const conta = FORCAS.map((f) => [f, linhas.filter((l) => l.f === f).length] as const).filter(([, n]) => n);
  return (
    <span className="sl-cb-mini" role="img" aria-label={conta.map(([f, n]) => `${n} ${nomes[f].toLowerCase()}`).join(' · ')}>
      {conta.map(([f, n]) => <span key={f} className={`sl-cob--${f}`} style={{flex: n}} />)}
    </span>
  );
}

function TextoOficial({corpo, lg}: {corpo: Corpo; lg: 'pt' | 'en'}): ReactNode {
  const {tx} = corpo;
  const eurlex = `https://eur-lex.europa.eu/legal-content/${lg === 'pt' ? 'PT' : 'EN'}/TXT/?uri=CELEX:${corpo.eur}`;
  const ligacao = <Link to={eurlex}>{translate({id: 'cobertura.eurlex', message: 'Ler o ato no EUR-Lex'})} ↗</Link>;
  const oficial = translate({id: 'cobertura.texto.oficial', message: 'Texto oficial (EUR-Lex, PT)', description: 'Rótulo do texto oficial da norma, na língua da página'});
  if (tx.n === 'c' || !tx.t) {
    return (
      <figure className="sl-cb-texto">
        <figcaption>{oficial}</figcaption>
        <p className="sl-cb-aviso">
          {translate({id: 'cobertura.texto.soLigacao', message: 'O texto desta obrigação não se consegue delimitar no ato; leia-o no EUR-Lex.'})} {ligacao}
        </p>
      </figure>
    );
  }
  // acima de CORTE, o corte faz-se no último espaço antes dele, para não partir uma palavra
  const n = Array.from(tx.t).length;
  const cabeca = Array.from(tx.t).slice(0, CORTE).join('');
  const espaco = cabeca.search(/\s\S*$/);
  const inicio = espaco > cabeca.length - 80 ? cabeca.slice(0, espaco) : cabeca;
  return (
    <figure className="sl-cb-texto">
      <figcaption>{tx.n === 'b' ? `${tx.rot} (EUR-Lex, EN)` : oficial} · {ligacao}</figcaption>
      {tx.n === 'b' && (
        <p className="sl-cb-aviso">
          {translate({id: 'cobertura.texto.unidade', message: 'O texto não se recorta só nesta obrigação: mostra-se a unidade inteira mais pequena que a contém.'})}
        </p>
      )}
      <blockquote>
        {n > CORTE ? (
          <>
            {inicio}…
            <details className="sl-cb-mais">
              <summary>{translate({id: 'cobertura.texto.completo', message: 'Ver o texto completo ({n} car.)'}, {n})}</summary>
              {tx.t.slice(inicio.length).trimStart()}
            </details>
          </>
        ) : tx.t}
      </blockquote>
    </figure>
  );
}

type Quem = {papeis: string[]; origem: 'u' | 'c'} | null;

function CorpoLinha({linha, corpo, lg, quem}: {linha: Linha; corpo: Corpo; lg: 'pt' | 'en'; quem: Quem}): ReactNode {
  const fora = linha.f === 'fora_de_ambito';
  const respostas = corpo.resp.length > 0 && (
    <ul className="sl-cb-resp">
      {corpo.resp.map((r, k) => (
        <li key={k}>
          {r.u ? <Link to={r.u} className={clsx(r.m && 'sl-cb-mono')}>{r.l}</Link> : <span className={clsx(r.m && 'sl-cb-mono')}>{r.l}</span>}
          {r.c && <span className="sl-cb-cap">{translate({id: 'cobertura.capitulo', message: 'Cap. {n}'}, {n: r.c})}</span>}
          {r.q ? (
            <q>{r.q}</q>
          ) : (
            <span className="sl-cb-sem">
              {r.s === 'espelho'
                ? translate({id: 'cobertura.citacao.espelho', message: 'a frase citada ainda não está nesta versão da página: abra a secção'})
                : translate({id: 'cobertura.citacao.acrescento', message: 'sem citação: a resposta é um requisito acrescentado pelo regime (ver «Requisitos acrescentados pelo regime»)'})}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="sl-cb-corpo">
      <div className="sl-cb-col">
        <h4>{translate({id: 'cobertura.norma', message: 'O que a norma pede'})}</h4>
        {corpo.dever && <p className="sl-cb-dever">{corpo.dever}</p>}
        {(corpo.cond || corpo.praz) && (
          <dl className="sl-cb-dl">
            {corpo.cond && <><dt>{translate({id: 'cobertura.condicoes', message: 'Condições'})}</dt><dd>{corpo.cond}</dd></>}
            {corpo.praz && <><dt>{translate({id: 'cobertura.prazos', message: 'Prazos'})}</dt><dd>{corpo.praz}</dd></>}
          </dl>
        )}
        <TextoOficial corpo={corpo} lg={lg} />
      </div>
      <div className="sl-cb-col">
        <h4>{fora ? translate({id: 'cobertura.fora', message: 'Porque fica fora'}) : translate({id: 'cobertura.manual', message: 'Como o Manual responde'})}</h4>
        {fora && <p>{corpo.fora}</p>}
        {fora && respostas && <h5>{translate({id: 'cobertura.toca', message: 'Onde o Manual lhe toca'})}</h5>}
        {respostas}
        {!fora && !respostas && <p className="sl-cb-sem">{translate({id: 'cobertura.semResposta', message: 'O Manual não responde a esta obrigação.'})}</p>}
        {corpo.falta && (
          <div className="sl-cb-falta">
            <h5>{translate({id: 'cobertura.falta', message: 'O que falta'})}</h5>
            <p>{corpo.ronda && <b>{corpo.ronda}. </b>}{corpo.falta}</p>
          </div>
        )}
        {corpo.nota && <p className="sl-cb-nota"><b>{translate({id: 'cobertura.nota', message: 'Nota da matriz'})}.</b> {corpo.nota}</p>}
        {quem && (
          <p className="sl-cb-quem">
            <b>{translate({id: 'cobertura.quem', message: 'Quem'})}</b>{' — '}
            {quem.origem === 'u'
              ? translate({id: 'cobertura.quem.us', message: 'pela user story'})
              : translate({id: 'cobertura.quem.catalogo', message: 'pelo catálogo do requisito'})}
            {': '}{quem.papeis.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}

type LinhaProps = {
  linha: Linha;
  dom: string; // o id do elemento: a mesma obrigação repete-se na vista por capítulo, com o capítulo à frente
  viaPolitica?: boolean;
  quem: Quem;
  nomes: Record<string, string>;
  visivel: boolean;
  aberta: boolean;
  onAbrir: (id: string, aberta: boolean) => void;
  corpo: Corpo | undefined;
  estado: 'nada' | 'a-carregar' | 'pronto' | 'erro';
  lg: 'pt' | 'en';
};

// A linha fechada não tem ligações no <summary>, para abrir com um toque em qualquer sítio; as ligações vivem no corpo.
const LinhaObrigacao = React.memo(function LinhaObrigacao({linha, dom, viaPolitica, quem, nomes, visivel, aberta, onAbrir, corpo, estado, lg}: LinhaProps): ReactNode {
  return (
    <details
      className={clsx('sl-cb-linha', viaPolitica && 'sl-cb-linha--via')}
      id={dom}
      hidden={!visivel}
      open={aberta}
      onToggle={(e) => { if (e.currentTarget.open !== aberta) onAbrir(dom, e.currentTarget.open); }}>
      <summary>
        <span className="sl-cb-f"><i className={`sl-cob--${linha.f}`} />{nomes[linha.f]}</span>
        <span className="sl-cb-id">{linha.id}</span>
        <span className="sl-cb-ref">{linha.ref}</span>
        {linha.tit && <span className="sl-cb-tit">{linha.tit}</span>}
        <span className="sl-cb-forma">
          {linha.forma.length
            ? linha.forma.map((e, k) => (
              <span key={k} className={clsx('sl-cb-chip', e.m && 'sl-cb-chip--id')}>
                {e.l}{e.c && <small> · {e.c}</small>}
              </span>
            ))
            : <span className="sl-cb-chip sl-cb-chip--vazio">{translate({id: 'cobertura.chip.semResposta', message: 'sem resposta'})}</span>}
        </span>
      </summary>
      {aberta && (corpo ? (
        <CorpoLinha linha={linha} corpo={corpo} lg={lg} quem={quem} />
      ) : (
        <p className="sl-cb-carregar">
          {estado === 'erro'
            ? translate({id: 'cobertura.erro', message: 'Não foi possível carregar o detalhe desta obrigação. Recarregue a página para tentar de novo.'})
            : translate({id: 'cobertura.aCarregar', message: 'A carregar…'})}
        </p>
      ))}
    </details>
  );
});

// ---------------------------------------------------------------- secção

export function CoberturaRegulamento({acto, resumo}: {acto: string; resumo: string}): ReactNode {
  const dados = useMemo(() => JSON.parse(resumo) as Resumo, [resumo]);
  const plugin = usePluginData('sbd-cobertura') as DadosPlugin;
  const lg = useIdioma();
  const {selectMessage} = usePluralForm();
  const num = useMemo(() => new Intl.NumberFormat(lg === 'en' ? 'en-GB' : 'pt-PT'), [lg]);
  const nomes = useMemo(() => Object.fromEntries(plugin.forcas.map((f) => [f.id, f.nome[lg]])), [plugin, lg]);
  const urlCorpos = useBaseUrl(`/${plugin.corpos?.[acto] || ''}`);
  const urlIndice = useBaseUrl(`/${plugin.indices?.[acto] || ''}`);
  const isBrowser = useIsBrowser();
  const location = useLocation();
  const history = useHistory();

  // estado: a vista, o capítulo, o papel e as forças vêm do URL (no HTML do build, os de omissão)
  const st = isBrowser ? lerEstado(location.search) : OMISSAO;
  const {forcas} = st;
  const mudar = useCallback((novo: Partial<Estado>) => {
    const e = {...lerEstado(window.location.search), ...novo};
    const q = new URLSearchParams(window.location.search);
    const ordenadas = FORCAS.filter((f) => e.forcas.includes(f));
    if (e.vista === 'artigo') q.delete('vista'); else q.set('vista', e.vista);
    if (e.cap) q.set('cap', e.cap); else q.delete('cap');
    if (e.papel) q.set('papel', e.papel); else q.delete('papel');
    if (ordenadas.join() === POR_OMISSAO.join()) q.delete('forca');
    else q.set('forca', ordenadas.join(','));
    const s = q.toString().replace(/%2C/g, ','); // ?forca=parcial,lacuna, com as vírgulas legíveis
    history.replace({pathname: window.location.pathname, search: s ? `?${s}` : '', hash: window.location.hash});
  }, [history]);
  const mudarForcas = useCallback((novas: string[]) => mudar({forcas: novas}), [mudar]);

  // o índice de capítulo e de papel, pedido ao carregar a página
  const [ix, setIx] = useState<Indice | null>(null);
  const [estadoIx, setEstadoIx] = useState<'a-carregar' | 'pronto' | 'erro'>('a-carregar');
  useEffect(() => {
    if (!isBrowser || !plugin.indices?.[acto]) return;
    let vivo = true;
    fetch(urlIndice)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((j) => { if (vivo) { setIx(j); setEstadoIx('pronto'); } })
      .catch(() => { if (vivo) setEstadoIx('erro'); });
    return () => { vivo = false; };
  }, [isBrowser, urlIndice, plugin, acto]);
  const precisaIx = st.vista === 'capitulo' || !!st.cap || !!st.papel;
  const vista: Vista = ix ? st.vista : 'artigo';
  const nomePapel = useMemo(() => Object.fromEntries((ix?.pap || []).map((p) => [p.id, p.nome])), [ix]);
  // um objeto por obrigação, feito uma vez: as linhas são React.memo
  const quemPorId = useMemo(() => {
    const out: Record<string, Quem> = {};
    for (const [id, x] of Object.entries(ix?.l || {})) if (x.p?.length) out[id] = {papeis: x.p.map((p) => nomePapel[p] || p), origem: x.po!};
    return out;
  }, [ix, nomePapel]);
  const quemDe = (id: string): Quem => quemPorId[id] ?? null;

  const [gruposAbertos, setGruposAbertos] = useState<Set<string>>(() => new Set(dados.grupos.slice(0, 2).map((g) => g.k)));
  const [abertas, setAbertas] = useState<Set<string>>(() => new Set());
  const [corpos, setCorpos] = useState<Record<string, Corpo> | null>(null);
  const [estado, setEstado] = useState<'nada' | 'a-carregar' | 'pronto' | 'erro'>('nada');
  const pedido = useRef(false);

  const carregar = useCallback(() => {
    if (pedido.current) return;
    pedido.current = true;
    setEstado('a-carregar');
    fetch(urlCorpos)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((j) => { setCorpos(j); setEstado('pronto'); })
      .catch(() => { setEstado('erro'); pedido.current = false; });
  }, [urlCorpos]);

  // abre-se por id do elemento (a mesma obrigação pode estar aberta num capítulo e fechada noutro)
  const abrirLinha = useCallback((id: string, aberta: boolean) => {
    setAbertas((a) => {
      const n = new Set(a);
      if (aberta) n.add(id); else n.delete(id);
      return n;
    });
    if (aberta) carregar();
  }, [carregar]);
  const abrirGrupo = (k: string, aberto: boolean) =>
    setGruposAbertos((a) => {
      const n = new Set(a);
      if (aberto) n.add(k); else n.delete(k);
      return n;
    });

  // a âncora: #cobre, #lacuna e #fora-de-ambito ligam o filtro; #<id> abre a linha (e o grupo) e liga a força dela
  // (o capítulo e o papel validados, `cap` e `papel`, são declarados mais abaixo e só se leem quando o efeito corre)
  const alvo = useRef<string | null>(null);
  const seccao = useRef(false); // o alvo é a secção ou uma âncora do filtro: não espera pelo corpo de nenhuma linha
  // na vista por capítulo, #<id> abre a linha no capítulo escolhido, se ela lá está, ou no primeiro onde está
  useEffect(() => {
    if (!isBrowser || (precisaIx && !ix)) return;
    const h = decodeURIComponent(location.hash.slice(1));
    // n77: #cobertura (a ligação de volta das intros) e as âncoras do filtro voltam a fazer scroll depois de a vista
    // estar desenhada: numa navegação do cliente, o tema faz o scroll antes de a página assentar, e a secção ficava acima do ecrã
    if (h === 'cobertura' || ANCORAS[h]) {
      if (ANCORAS[h]) mudarForcas(ANCORAS[h]);
      alvo.current = h;
      seccao.current = true;
      return;
    }
    for (const g of dados.grupos) {
      for (const sub of [g, ...(g.sub || [])]) {
        const l = (sub.linhas || []).find((x) => x.id.toLowerCase() === h);
        if (!l) continue;
        // os filtros que a escondem saem: a força junta-se às ligadas, e o papel e o capítulo, se não são os dela, limpam-se
        const novo: Partial<Estado> = {};
        if (!forcas.includes(l.f)) novo.forcas = [...forcas, l.f];
        const x = ix?.l[l.id];
        if (x && papel && !x.p?.includes(papel)) novo.papel = '';
        if (x && cap && !x.cd.includes(cap) && !x.cp.includes(cap)) novo.cap = '';
        if (Object.keys(novo).length) mudar(novo);
        if (vista === 'capitulo' && x) {
          const todos = [...x.cd, ...x.cp];
          const c = todos.includes(cap) ? cap : todos.sort()[0] ?? SEM;
          setGruposAbertos((a) => new Set([...a, `cap|${c}`]));
          abrirLinha(`${prefixoCap(c)}${h}`, true);
          alvo.current = `${prefixoCap(c)}${h}`;
        } else {
          setGruposAbertos((a) => new Set([...a, g.k, sub.k]));
          abrirLinha(h, true);
          alvo.current = h;
        }
        return;
      }
    }
    // só quando muda a âncora ou chega o índice: as forças em uso no momento contam, mas não voltam a disparar isto
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBrowser, location.hash, dados, ix]);
  useEffect(() => {
    if (!alvo.current) return;
    const el = document.getElementById(alvo.current);
    // só depois de o grupo abrir (dentro de um <details> fechado, a linha não tem caixa) e de o corpo chegar: antes
    // disso a página ainda é curta e o scroll não chega à linha
    if (el && !el.hidden && el.getClientRects().length && (seccao.current || corpos || estado === 'erro')) {
      alvo.current = null;
      seccao.current = false;
      requestAnimationFrame(() => el.scrollIntoView());
    }
  });

  // os menus contam só o que está dentro do âmbito: Capítulo pelas diretas e pelas só via política, «Sou…» pela regra R2
  const todas = useMemo(() => dados.grupos.flatMap(linhasDe), [dados]);
  const dentro = useMemo(() => todas.filter((l) => l.f !== 'fora_de_ambito'), [todas]);
  const opcoesCap = useMemo(() => (ix ? Object.keys(ix.cap).sort().map((c) => ({
    c,
    n: dentro.filter((l) => ix.l[l.id]?.cd.includes(c)).length,
    p: dentro.filter((l) => ix.l[l.id]?.cp.includes(c)).length,
  })).filter((o) => o.n + o.p) : []), [ix, dentro]);
  const opcoesPapel = useMemo(() => (ix ? ix.pap.map((p) => ({...p, n: dentro.filter((l) => ix.l[l.id]?.p?.includes(p.id)).length})).filter((o) => o.n) : []), [ix, dentro]);

  const alternar = (f: string) => mudarForcas(forcas.includes(f) ? forcas.filter((x) => x !== f) : [...forcas, f]);
  // um capítulo ou um papel do URL que não está nos menus não conta
  const cap = opcoesCap.some((o) => o.c === st.cap) ? st.cap : '';
  const papel = opcoesPapel.some((o) => o.id === st.papel) ? st.papel : '';
  // escolher um capítulo na vista por capítulo abre o grupo dele
  useEffect(() => {
    if (vista === 'capitulo' && cap) setGruposAbertos((a) => (a.has(`cap|${cap}`) ? a : new Set([...a, `cap|${cap}`])));
  }, [vista, cap]);

  // a força e o papel valem nas duas vistas; o capítulo, na vista por artigo, mostra as diretas e as que só chegam por
  // uma política (estas tracejadas, como na vista por capítulo, onde o capítulo escolhe o grupo)
  const noCap = (l: Linha) => !!ix && (ix.l[l.id]?.cd.includes(cap) || ix.l[l.id]?.cp.includes(cap));
  const visivel = (l: Linha) =>
    forcas.includes(l.f) &&
    (!papel || !!ix?.l[l.id]?.p?.includes(papel)) &&
    (!cap || vista === 'capitulo' || noCap(l));

  // os grupos da vista por capítulo: 00–14 com as diretas e as só via política, e «Sem capítulo» no fim
  const gruposCap = useMemo(() => {
    if (!ix) return [];
    const gs = Object.keys(ix.cap).sort().map((c) => ({
      c,
      dir: todas.filter((l) => ix.l[l.id]?.cd.includes(c)),
      pol: todas.filter((l) => ix.l[l.id]?.cp.includes(c)),
    }));
    gs.push({c: SEM, dir: todas.filter((l) => !ix.l[l.id]?.cd.length && !ix.l[l.id]?.cp.length), pol: []});
    return gs.filter((g) => g.dir.length + g.pol.length);
  }, [ix, todas]);
  const gruposCapVisiveis = gruposCap.filter((g) => !cap || g.c === cap);

  // o contador conta obrigações distintas (na vista por capítulo, a mesma pode estar em vários grupos)
  const nVisiveis = vista === 'capitulo'
    ? new Set(gruposCapVisiveis.flatMap((g) => [...g.dir, ...g.pol]).filter(visivel).map((l) => l.id)).size
    : todas.filter(visivel).length;

  const todosOsGrupos = (abrir: boolean) => {
    if (!abrir) { setGruposAbertos(new Set()); return; }
    if (vista === 'capitulo') setGruposAbertos(new Set(gruposCapVisiveis.filter((g) => [...g.dir, ...g.pol].some(visivel)).map((g) => `cap|${g.c}`)));
    else setGruposAbertos(new Set(dados.grupos.flatMap((g) => [g, ...(g.sub || [])]).filter((g) => linhasDe(g).some(visivel)).map((g) => g.k)));
  };

  const contagemGrupo = (g: Grupo) => {
    const ls = linhasDe(g);
    const v = ls.filter(visivel).length;
    const n = v === ls.length ? num.format(ls.length) : `${num.format(v)} / ${num.format(ls.length)}`;
    return selectMessage(ls.length, translate({id: 'cobertura.grupo.obrigacoes', message: '{n} obrigação|{n} obrigações', description: 'Número de obrigações de um grupo (formas do plural separadas por «|»); {n} pode ser «2 / 18» com filtro'}, {n}));
  };

  const linha = (l: Linha, prefixo = '', viaPolitica = false) => {
    const dom = `${prefixo}${l.id.toLowerCase()}`;
    return (
      <LinhaObrigacao key={dom} linha={l} dom={dom} viaPolitica={viaPolitica} quem={quemDe(l.id)} nomes={nomes} visivel={visivel(l)}
        aberta={abertas.has(dom)} onAbrir={abrirLinha} corpo={corpos?.[l.id]} estado={estado} lg={lg} />
    );
  };
  const linhas = (ls: Linha[]) => (
    <div className="sl-cb-linhas">{ls.map((l) => linha(l, '', !!cap && !ix?.l[l.id]?.cd.includes(cap)))}</div>
  );

  const grupo = (g: Grupo, nivel: 1 | 2): ReactNode => {
    const ls = linhasDe(g);
    return (
      <details key={g.k} className={clsx('sl-cb-grupo', nivel === 2 && 'sl-cb-grupo--sub')} hidden={!ls.some(visivel)} open={gruposAbertos.has(g.k)}
        onToggle={(e) => { if (e.currentTarget.open !== gruposAbertos.has(g.k)) abrirGrupo(g.k, e.currentTarget.open); }}>
        <summary>
          {g.ato && <span className="sl-cb-g-ato">{g.ato}</span>}
          <span className="sl-cb-g-nome"><b>{g.nome}</b>{g.tit && ` — ${g.tit}`}</span>
          <MiniBarra linhas={ls} nomes={nomes} />
          <span className="sl-cb-g-n">{contagemGrupo(g)}</span>
        </summary>
        {g.linhas?.length ? linhas(g.linhas) : null}
        {g.sub && <div className="sl-cb-subgrupos">{g.sub.map((s) => grupo(s, 2))}</div>}
      </details>
    );
  };

  const fracao = (ls: Linha[]) => {
    const v = ls.filter(visivel).length;
    return v === ls.length ? num.format(v) : `${num.format(v)} / ${num.format(ls.length)}`;
  };
  const grupoCap = ({c, dir, pol}: (typeof gruposCap)[number]): ReactNode => {
    const k = `cap|${c}`;
    const prefixo = prefixoCap(c);
    const polVis = pol.filter(visivel).length;
    return (
      <details key={k} className="sl-cb-grupo" hidden={![...dir, ...pol].some(visivel)} open={gruposAbertos.has(k)}
        onToggle={(e) => { if (e.currentTarget.open !== gruposAbertos.has(k)) abrirGrupo(k, e.currentTarget.open); }}>
        <summary>
          <span className="sl-cb-g-ato">{c === SEM ? '—' : translate({id: 'cobertura.capitulo', message: 'Cap. {n}'}, {n: c})}</span>
          <span className="sl-cb-g-nome"><b>{c === SEM ? translate({id: 'cobertura.porCapitulo.sem', message: 'Sem capítulo: a resposta vive só nesta página'}) : ix!.cap[c]}</b></span>
          <MiniBarra linhas={dir} nomes={nomes} />
          <span className="sl-cb-g-n">
            {c === SEM
              ? selectMessage(dir.length, translate({id: 'cobertura.grupo.obrigacoes', message: '{n} obrigação|{n} obrigações', description: 'Número de obrigações de um grupo (formas do plural separadas por «|»); {n} pode ser «2 / 18» com filtro'}, {n: fracao(dir)}))
              : selectMessage(dir.length, translate({
                id: 'cobertura.porCapitulo.contagem',
                message: '{d} direta · {p} via política|{d} diretas · {p} via política',
                description: 'Contagem de um capítulo na vista por capítulo (formas do plural separadas por «|», pelas diretas); {d} e {p} podem ser «2 / 18» com filtro',
              }, {d: fracao(dir), p: fracao(pol)}))}
          </span>
        </summary>
        <div className="sl-cb-linhas">
          {c === SEM && (
            <p className="sl-cb-sub-nota">{translate({id: 'cobertura.porCapitulo.semNota', message: 'Dentro do âmbito, as lacunas sem resposta e as obrigações cobertas só por requisitos acrescentados pelo regime; fora de âmbito, as que não têm resposta em nenhum capítulo.'})}</p>
          )}
          {dir.map((l) => linha(l, prefixo))}
          {pol.length > 0 && (
            <div className="sl-cb-sub" hidden={!polVis}>
              <h5>{translate({id: 'cobertura.porCapitulo.via', message: 'Também via política ({n})'}, {n: num.format(polVis)})}</h5>
              <p className="sl-cb-sub-nota">{translate({id: 'cobertura.porCapitulo.viaNota', message: 'Obrigações que este capítulo não cita diretamente, mas a que o Manual responde com uma política que o capítulo lista na sua página «Políticas».'})}</p>
            </div>
          )}
          {pol.map((l) => linha(l, prefixo, true))}
        </div>
      </details>
    );
  };

  const total = num.format(dados.total);
  return (
    <div className="sl-cb" data-acto={acto}>
      {Object.keys(ANCORAS).map((id) => <span key={id} id={id} className="sl-cb-ancora" />)}
      <p>
        {translate({id: 'cobertura.intro', message: 'Todas as obrigações do regime na matriz de cobertura do Manual, uma por linha e agrupadas por artigo. Cada linha diz a força da cobertura e a forma da resposta; ao abri-la, a obrigação fica à esquerda e a resposta do Manual à direita.'})}
        {dados.excluidas > 0 && ' '}
        {dados.excluidas > 0 && selectMessage(dados.excluidas, translate({
          id: 'cobertura.excluidas',
          message: 'A obrigação dirigida às autoridades não cria dever para a organização e não entra aqui.|As {n} obrigações dirigidas às autoridades não criam dever para a organização e não entram aqui.',
          description: 'Obrigações da matriz dirigidas às autoridades (formas do plural separadas por «|»)',
        }, {n: num.format(dados.excluidas)}))}
      </p>
      <div className="sl-cb-cab" id="forca">
        <p className="sl-cb-rot">
          {translate({id: 'cobertura.barra.rotulo', message: 'Obrigações por força de cobertura · {n} obrigações'}, {n: total})}
        </p>
        <div className="sl-cb-barra" role="group" aria-label={translate({id: 'cobertura.barra.ariaLabel', message: 'Filtrar pela força de cobertura'})}>
          {FORCAS.filter((f) => dados.contagem[f]).map((f) => (
            <button key={f} type="button" className="sl-cb-seg" aria-pressed={forcas.includes(f)} style={{flexGrow: dados.contagem[f]}} onClick={() => alternar(f)}>
              <span className={`sl-cb-seg__cor sl-cob--${f}`} />
              <span className="sl-cb-seg__txt"><b>{num.format(dados.contagem[f])}</b> {nomes[f]}</span>
            </button>
          ))}
        </div>
        <details className="sl-cb-legenda">
          <summary>{translate({id: 'cobertura.legenda', message: 'O que quer dizer cada força'})}</summary>
          <dl>
            {plugin.forcas.map((f) => (
              <div key={f.id}>
                <dt><i className={`sl-cob--${f.id}`} />{f.nome[lg]}</dt>
                <dd>{f.descricao[lg]}</dd>
              </div>
            ))}
          </dl>
        </details>
        <div className="sl-cb-ferr">
          <div className="sl-cb-vista" role="group" aria-label={translate({id: 'cobertura.vista.ariaLabel', message: 'Vista'})}>
            {(['artigo', 'capitulo'] as const).map((v) => (
              <button key={v} type="button" aria-pressed={vista === v} disabled={!ix} onClick={() => mudar({vista: v})}>
                {v === 'artigo'
                  ? translate({id: 'cobertura.vista.artigo', message: 'Por artigo'})
                  : translate({id: 'cobertura.vista.capitulo', message: 'Por capítulo do Manual'})}
              </button>
            ))}
          </div>
          <label>
            <span>{translate({id: 'cobertura.filtro.capitulo', message: 'Capítulo'})}</span>
            <select value={cap} disabled={!ix} onChange={(e) => mudar({cap: e.target.value})}>
              <option value="">{translate({id: 'cobertura.filtro.capituloTodos', message: 'Todos os capítulos'})}</option>
              {opcoesCap.map((o) => (
                <option key={o.c} value={o.c}>
                  {`${o.c} · ${ix!.cap[o.c]} (${num.format(o.n)}${o.p ? ` + ${num.format(o.p)}` : ''})`}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>{translate({id: 'cobertura.filtro.papel', message: 'Sou…'})}</span>
            <select value={papel} disabled={!ix} onChange={(e) => mudar({papel: e.target.value})}>
              <option value="">{translate({id: 'cobertura.filtro.papelTodos', message: 'Qualquer papel'})}</option>
              {opcoesPapel.map((o) => <option key={o.id} value={o.id}>{`${o.nome} (${num.format(o.n)})`}</option>)}
            </select>
          </label>
        </div>
        <p className="sl-cb-ferr-nota">
          {translate({id: 'cobertura.filtro.nota', message: 'Os menus contam só o que está dentro do âmbito; no Capítulo, as obrigações diretas + as que só chegam por uma política, que aparecem tracejadas. O papel é o da user story que operacionaliza a obrigação ou, se não há nenhuma, o «Responsável típico» do catálogo do requisito (Cap. 02); o caminho por políticas não conta.'})}
          {estadoIx === 'erro' && ` ${translate({id: 'cobertura.indice.erro', message: 'Não foi possível carregar o índice de capítulos e papéis. Recarregue a página para tentar de novo.'})}`}
        </p>
        <div className="sl-cb-estado">
          <output aria-live="polite">
            {selectMessage(dados.total, translate({
              id: 'cobertura.estado',
              message: 'A mostrar {v} de {n} obrigação|A mostrar {v} de {n} obrigações',
              description: 'Contador da secção #cobertura (formas do plural separadas por «|», pelo total)',
            }, {v: num.format(nVisiveis), n: total}))}
          </output>
          <span className="sl-cb-acoes">
            <button type="button" onClick={() => todosOsGrupos(true)}>{translate({id: 'cobertura.abrirTodos', message: 'Abrir todos'})}</button>
            <button type="button" onClick={() => todosOsGrupos(false)}>{translate({id: 'cobertura.fecharTodos', message: 'Fechar todos'})}</button>
            <button type="button" onClick={() => mudar({cap: '', papel: '', forcas: POR_OMISSAO})}>{translate({id: 'cobertura.limpar', message: 'Limpar filtros'})}</button>
          </span>
        </div>
      </div>
      {precisaIx && !ix ? (
        <p className="sl-cb-carregar">
          {estadoIx === 'erro'
            ? translate({id: 'cobertura.indice.erro', message: 'Não foi possível carregar o índice de capítulos e papéis. Recarregue a página para tentar de novo.'})
            : translate({id: 'cobertura.aCarregar', message: 'A carregar…'})}
        </p>
      ) : vista === 'capitulo' ? (
        <div className="sl-cb-lista">
          <p className="sl-cb-sub-nota">
            {translate({id: 'cobertura.porCapitulo.nota', message: 'Cada obrigação entra no capítulo de cada requisito, user story ou página da resposta, e uma obrigação pode estar em vários capítulos; o contador conta-a uma vez. O capítulo de um requisito é o do catálogo onde está: por isso o Cap. 02 recebe os requisitos aplicacionais.'})}
          </p>
          {gruposCapVisiveis.map(grupoCap)}
        </div>
      ) : (
        <div className="sl-cb-lista">{dados.grupos.map((g) => grupo(g, 1))}</div>
      )}
      {nVisiveis === 0 && <p className="sl-cb-vazio">{translate({id: 'cobertura.nenhuma', message: 'Nenhuma obrigação com estes filtros.'})}</p>}
      <p className="sl-cb-gerado">
        {translate({id: 'cobertura.gerado', message: 'Contado no build a partir de {matriz} e de {obrigacoes}.'}, {
          matriz: `_matriz/${acto}.yaml`,
          obrigacoes: `translation/sources/eurlex/obrigacoes/${acto}.json`,
        })}
      </p>
    </div>
  );
}
