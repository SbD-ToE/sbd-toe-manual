import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import s from './Figuras.module.css';

// Figura de referência (sprint visual, fase B, maquete TresUsosIA). Desenhada em SVG à largura da coluna de texto (958 px);
// os rótulos estão em translate() e passam ao code.json do EN. O texto da página diz o essencial (o KG não lê figuras).
// Abaixo de ~760 px a figura desliza na horizontal em vez de encolher (regras de uso: texto ≥ 12 px).

export default function TresUsosIA(): ReactNode {
  return (
    <figure className={s.figura}>
      <div className={s.rolo}>
        <svg viewBox="0 0 958 380" className={s.svg} role="group" aria-label={translate({id: 'figura.tresUsos.aria', message: "Os três usos da IA assentam nos mesmos elementos do software"})}>
  <defs><marker id="tresUsos-ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className={s.arrowhead}/></marker></defs>
  {/* três cartões */}
  <a href={useBaseUrl('/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-011')} className={s.link}><g>
    <rect className={s.box} x="8" y="8" width="300" height="190" rx="6"/>
    <text className={s.tb} x="28" y="42">{translate({id: 'figura.tresUsos.t01', message: "Construir IA"})}</text>
    <text className={s.tm} x="28" y="70">{translate({id: 'figura.tresUsos.t02', message: "Treino e fine-tuning, datasets,"})}</text>
    <text className={s.tm} x="28" y="90">{translate({id: 'figura.tresUsos.t03', message: "pesos, modelos servidos em"})}</text>
    <text className={s.tm} x="28" y="110">{translate({id: 'figura.tresUsos.t04', message: "infraestrutura própria"})}</text>
    <text className={s.tchip} x="28" y="176">{translate({id: 'figura.tresUsos.t05', message: "Caps. 03 · 05 · 09 · 10 · Pol. 39"})}</text>
  </g></a>
  <a href={useBaseUrl('/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos')} className={s.link}><g>
    <rect className={s.box_accent} x="329" y="8" width="300" height="190" rx="6"/>
    <text className={s.tb} x="349" y="42">{translate({id: 'figura.tresUsos.t06', message: "Usar IA no ciclo de vida"})}</text>
    <text className={s.tm} x="349" y="70">{translate({id: 'figura.tresUsos.t07', message: "Assistentes e agentes que"})}</text>
    <text className={s.tm} x="349" y="90">{translate({id: 'figura.tresUsos.t08', message: "especificam, escrevem, revêem,"})}</text>
    <text className={s.tm} x="349" y="110">{translate({id: 'figura.tresUsos.t09', message: "testam e operam software"})}</text>
    <text className={s.tchip} x="349" y="176">{translate({id: 'figura.tresUsos.t10', message: "Cap. 02 (AUT) · Pol. 16 · 38"})}</text>
  </g></a>
  <a href={useBaseUrl('/sbd-toe/sbd-manual/arquitetura-segura/recomendacoes-avancadas#ai-ml')} className={s.link}><g>
    <rect className={s.box} x="650" y="8" width="300" height="190" rx="6"/>
    <text className={s.tb} x="670" y="42">{translate({id: 'figura.tresUsos.t11', message: "A IA como produto"})}</text>
    <text className={s.tm} x="670" y="70">{translate({id: 'figura.tresUsos.t12', message: "Componentes de IA, com ou sem"})}</text>
    <text className={s.tm} x="670" y="90">{translate({id: 'figura.tresUsos.t13', message: "agentes, no produto ou em"})}</text>
    <text className={s.tm} x="670" y="110">{translate({id: 'figura.tresUsos.t14', message: "processos da organização"})}</text>
    <text className={s.tchip} x="670" y="176">{translate({id: 'figura.tresUsos.t15', message: "Caps. 03–05 · 11 · 12 · AI Act"})}</text>
  </g></a>
  {/* setas para a base */}
  <path className={s.arrow} d="M158,198 V262" markerEnd="url(#tresUsos-ah)"/>
  <path className={s.arrow} d="M479,198 V262" markerEnd="url(#tresUsos-ah)"/>
  <path className={s.arrow} d="M800,198 V262" markerEnd="url(#tresUsos-ah)"/>
  {/* base comum */}
  <rect className={s.band} x="8" y="266" width="942" height="104" rx="6"/>
  <text className={s.tb} x="479" y="300" textAnchor="middle">{translate({id: 'figura.tresUsos.t16', message: "Os mesmos elementos, seguros por desenho"})}</text>
  <text className={s.t} x="479" y="328" textAnchor="middle">{translate({id: 'figura.tresUsos.t17', message: "código · dependências · containers · infraestrutura · identidades · dados"})}</text>
  <text className={s.tf} x="479" y="354" textAnchor="middle">{translate({id: 'figura.tresUsos.t18', message: "Por isso a IA não tem manual à parte e atravessa os capítulos"})}</text>
</svg>
      </div>
    </figure>
  );
}
