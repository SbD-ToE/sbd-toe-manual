// src/components/Leitura/index.tsx
// Blocos de interface das páginas de leitura longa (n56 «Pimpup», proposta §4.3, §4.8 e §4.9, maquete M8; fatia n64).
// O plugin rehype src/plugins/paineis põe-nos nos macro-processos, nas páginas «Requisitos aplicáveis» do cross-check
// e no Licenciamento, e src/theme/MDXComponents regista-os. O texto do cânone e o de src/pages não mudam: estes blocos
// recebem-no como filhos, ou resumem o que a própria página já diz. Nada se guarda no browser nem no URL.
// Estilos em src/css/custom.css §17.
import React, {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {usePluralForm} from '@docusaurus/theme-common';
import {chapters, chapterTitle} from '@site/src/components/DocEyebrow';

const slugDoCapitulo: Record<string, string> = Object.fromEntries(Object.entries(chapters).map(([slug, n]) => [n, slug]));

function useNumero() {
  const {i18n} = useDocusaurusContext();
  const fmt = new Intl.NumberFormat(i18n.currentLocale === 'en' ? 'en-GB' : 'pt-PT');
  return (n: number) => fmt.format(n);
}

// ---------------------------------------------------------------- Macro-processos (§4.8)

// Um passo do percurso da tabela-resumo («01 → 02 → 05–13», «00 → 13 → 14 (ramo automatismos: 02)», «00–14 (todos)»):
// o capítulo, ou o intervalo, e o que vem a seguir entre parênteses.
function Passo({passo}: {passo: string}): ReactNode {
  const m = /^(\d{2})(?:\s*[–-]\s*(\d{2}))?\s*(.*)$/.exec(passo.trim());
  if (!m) return <span className="sl-mp-percurso__nota">{passo}</span>;
  const [, a, b, resto] = m;
  const ficha = b ? (
    <span className="sl-mp-percurso__cap" title={`${chapterTitle(a)} – ${chapterTitle(b)}`}>§{a}–{b}</span>
  ) : slugDoCapitulo[a] ? (
    <Link className="sl-mp-percurso__cap" to={`/sbd-toe/sbd-manual/${slugDoCapitulo[a]}/intro`} title={chapterTitle(a)}>§{a}</Link>
  ) : (
    <span className="sl-mp-percurso__cap">§{a}</span>
  );
  return (
    <>
      {ficha}
      {resto && <span className="sl-mp-percurso__nota"> {resto}</span>}
    </>
  );
}

// Cabeçalho-ficha de cada macro-processo: à esquerda, «Finalidade e invariante» (o H3 e o texto, que o plugin muda
// para aqui); à direita, a continuidade e o percurso de capítulos da tabela-resumo, com os capítulos em fichas «§NN».
export function FichaMacroProcesso({mp, percurso, continuidade, children}: {mp: string; percurso?: string; continuidade?: string; children: ReactNode}): ReactNode {
  const passos = (percurso ?? '').split('→').map((p) => p.trim()).filter(Boolean);
  return (
    <div className="sl-ficha sl-ficha--mp">
      <div className="sl-ficha__principal">
        <p className="sl-ficha__acto">{mp}</p>
        {children}
      </div>
      {(continuidade || passos.length > 0) && (
        <dl className="sl-ficha__meta">
          {continuidade && (
            <>
              <dt>{translate({id: 'leitura.mp.continuidade', message: 'Continuidade', description: 'Ficha do macro-processo: a continuidade que preserva (tabela-resumo da página)'})}</dt>
              <dd>{continuidade}</dd>
            </>
          )}
          {passos.length > 0 && (
            <>
              <dt>{translate({id: 'leitura.mp.percurso', message: 'Percurso de capítulos', description: 'Ficha do macro-processo: os capítulos por onde passa'})}</dt>
              <dd>
                <ol className="sl-mp-percurso">
                  {passos.map((p) => (
                    <li key={p}><Passo passo={p} /></li>
                  ))}
                </ol>
              </dd>
            </>
          )}
        </dl>
      )}
    </div>
  );
}

// ---------------------------------------------------------------- Requisitos aplicáveis (§4.3, P-13)

type Nivel = 'todos' | 'l1' | 'l2' | 'l3';
type Marca = 'todas' | 'base' | 'regime' | 'nao';

// Filtro por nível e por marca (✔ seleção base · ▲ elevado ou acrescentado pelo regime · — não selecionado) sobre a
// tabela que recebe como filho. As linhas trazem do plugin data-l1/-l2/-l3. Com um nível e sem marca, ficam as linhas
// que se aplicam nesse nível (✔ ou ▲); com uma marca, as que a têm nesse nível (ou em qualquer nível, sem nível).
// Só a vista muda: nada vai para o URL nem fica guardado.
export function FiltroRequisitos({children}: {children: ReactNode}): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const num = useNumero();
  const {selectMessage} = usePluralForm();
  const [nivel, setNivel] = useState<Nivel>('todos');
  const [marca, setMarca] = useState<Marca>('todas');
  const [conta, setConta] = useState<[number, number] | null>(null);

  useEffect(() => {
    const linhas = Array.from(ref.current?.querySelectorAll<HTMLTableRowElement>('tbody > tr') ?? []);
    let visiveis = 0;
    for (const tr of linhas) {
      const celulas = nivel === 'todos' ? [tr.dataset.l1, tr.dataset.l2, tr.dataset.l3] : [tr.dataset[nivel]];
      const fica = marca === 'todas' ? nivel === 'todos' || (celulas[0] !== 'nao' && celulas[0] !== undefined) : celulas.includes(marca);
      tr.hidden = !fica;
      if (fica) visiveis += 1;
    }
    setConta([visiveis, linhas.length]);
  }, [nivel, marca]);

  const niveis: [Nivel, string][] = [
    ['todos', translate({id: 'leitura.requisitos.todos', message: 'Todos', description: 'Filtro dos requisitos aplicáveis: todos os níveis'})],
    ['l1', 'L1'],
    ['l2', 'L2'],
    ['l3', 'L3'],
  ];
  const marcas: [Marca, string, string][] = [
    ['todas', translate({id: 'leitura.requisitos.todas', message: 'Todas', description: 'Filtro dos requisitos aplicáveis: todas as marcas'}), ''],
    ['base', '✔', translate({id: 'leitura.requisitos.base', message: 'seleção base do nível'})],
    ['regime', '▲', translate({id: 'leitura.requisitos.regime', message: 'elevado ou acrescentado pelo regime'})],
    ['nao', '—', translate({id: 'leitura.requisitos.nao', message: 'não selecionado'})],
  ];
  const rotuloNivel = translate({id: 'leitura.requisitos.nivel', message: 'Nível'});
  const rotuloMarca = translate({id: 'leitura.requisitos.marca', message: 'Marca', description: 'Filtro dos requisitos aplicáveis: a marca da célula (✔, ▲, —)'});
  return (
    <div className="sl-req" ref={ref}>
      <div className="sl-req-filtro">
        <div className="sl-pol-filtro" role="group" aria-label={rotuloNivel}>
          <span className="sl-pol-filtro__rotulo" aria-hidden="true">{rotuloNivel}</span>
          {niveis.map(([v, r]) => (
            <button key={v} type="button" aria-pressed={nivel === v} onClick={() => setNivel(v)}>{r}</button>
          ))}
        </div>
        <div className="sl-pol-filtro" role="group" aria-label={rotuloMarca}>
          <span className="sl-pol-filtro__rotulo" aria-hidden="true">{rotuloMarca}</span>
          {marcas.map(([v, r, t]) => (
            <button key={v} type="button" aria-pressed={marca === v} title={t || undefined} aria-label={t ? `${r} ${t}` : undefined} onClick={() => setMarca(v)}>
              {r}{t && <span className="sl-req-filtro__desc"> {t}</span>}
            </button>
          ))}
        </div>
      </div>
      <p className="sl-pol-estado" aria-live="polite">
        {conta &&
          selectMessage(
            conta[1],
            translate(
              {
                id: 'leitura.requisitos.estado',
                message: '{v} de um requisito|{v} de {n} requisitos',
                description: 'Requisitos visíveis com o filtro (formas do plural separadas por «|», pelo total)',
              },
              {v: num(conta[0]), n: num(conta[1])},
            ),
          )}
      </p>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------- Licenciamento (§4.9)

// Ficha da licença no topo da página: o que o primeiro parágrafo da página já diz (licença, registo IGAC e titular),
// com a ligação ao texto legal.
export function FichaLicenca(): ReactNode {
  return (
    <div className="sl-ficha sl-ficha--licenca">
      <div className="sl-ficha__principal">
        <p className="sl-ficha__acto">CC BY-SA 4.0</p>
        <p className="sl-ficha__ref">Creative Commons Attribution–ShareAlike 4.0 International</p>
        <p className="sl-ficha__desc">
          <Link to="https://creativecommons.org/licenses/by-sa/4.0/legalcode">
            {translate({id: 'leitura.licenca.textoLegal', message: 'Texto legal completo'})}
          </Link>
        </p>
      </div>
      <dl className="sl-ficha__meta">
        <dt>{translate({id: 'leitura.licenca.registo', message: 'Registo IGAC'})}</dt>
        <dd>949/2025</dd>
        <dt>{translate({id: 'leitura.licenca.titular', message: 'Titular do registo'})}</dt>
        <dd>Pedro Farinha</dd>
        <dt>{translate({id: 'leitura.licenca.derivadas', message: 'Obras derivadas'})}</dt>
        <dd>{translate({id: 'leitura.licenca.mesmaLicenca', message: 'Mesma licença (CC BY-SA 4.0)'})}</dd>
      </dl>
    </div>
  );
}

// «Pode» e «Tem de» em duas colunas: o plugin passa a lista de «Esta licença permite:» como duas listas, a do
// primeiro item e a dos seguintes; o texto dos itens não muda.
export function CondicoesLicenca({children}: {children: ReactNode}): ReactNode {
  const [pode, temDe] = React.Children.toArray(children);
  return (
    <div className="sl-licenca-cols">
      <div className="sl-licenca-col">
        <p className="sl-licenca-col__rotulo">{translate({id: 'leitura.licenca.pode', message: 'Pode'})}</p>
        {pode}
      </div>
      <div className="sl-licenca-col">
        <p className="sl-licenca-col__rotulo">{translate({id: 'leitura.licenca.temDe', message: 'Tem de'})}</p>
        {temDe}
      </div>
    </div>
  );
}
