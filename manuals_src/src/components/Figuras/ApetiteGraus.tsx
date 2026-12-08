import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import s from './Figuras.module.css';

// Figura de referência (sprint visual, fase B, maquete ApetiteGraus). Desenhada em SVG à largura da coluna de texto (958 px);
// os rótulos estão em translate() e passam ao code.json do EN. O texto da página diz o essencial (o KG não lê figuras).
// Abaixo de ~760 px a figura desliza na horizontal em vez de encolher (regras de uso: texto ≥ 12 px).

export default function ApetiteGraus(): ReactNode {
  return (
    <figure className={s.figura}>
      <div className={s.rolo}>
        <svg viewBox="0 0 958 458" className={s.svg} role="img" aria-label={translate({id: 'figura.apetite.aria', message: "Em que pontos do processo intervém uma pessoa em AP1, AP2 e AP3"})}>
  <defs><marker id="apetite-ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" className={s.arrowhead}/></marker></defs>
  <g className={s.tf}>
  <text x="236" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t01', message: "Especificação"})}</text>
  <text x="360" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t02', message: "Agente escreve"})}</text>
  <text x="484" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t03', message: "Gates e verificador"})}</text>
  <text x="608" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t04', message: "Revisão / merge"})}</text>
  <text x="732" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t05', message: "Promoção"})}</text>
  <text x="856" y="20" textAnchor="middle">{translate({id: 'figura.apetite.t06', message: "Depois: amostra"})}</text>
  </g>
  <line className={s.sep} x1="0" y1="34" x2="958" y2="34"/>
  <text className={s.rowlabel} x="8" y="70">{translate({id: 'figura.apetite.t07', message: "AP1"})}</text><text className={s.rowsub} x="8" y="90">{translate({id: 'figura.apetite.t08', message: "Humano em cada"})}</text><text className={s.rowsub} x="8" y="108">{translate({id: 'figura.apetite.t09', message: "alteração (omissão)"})}</text>
  <rect className={s.step_p} x="178" y="54" width="116" height="44" rx="6"/><text className={s.ts} x="236" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t10', message: "lê"})}</text>
  <path className={s.arrow} d="M294,76 H301" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="302" y="54" width="116" height="44" rx="6"/><text className={s.ts} x="360" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t11', message: "escreve"})}</text>
  <path className={s.arrow} d="M418,76 H425" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="426" y="54" width="116" height="44" rx="6"/><text className={s.ts} x="484" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t12', message: "verifica"})}</text>
  <path className={s.arrow} d="M542,76 H549" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step_p} x="550" y="54" width="116" height="44" rx="6"/><text className={s.ts} x="608" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t13', message: "revê cada uma"})}</text>
  <path className={s.arrow} d="M666,76 H673" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step_p} x="674" y="54" width="116" height="44" rx="6"/><text className={s.ts} x="732" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t14', message: "aprova"})}</text>
  <text className={s.tf} x="856" y="81" textAnchor="middle">{translate({id: 'figura.apetite.t15', message: "—"})}</text>
  <line className={s.sep} x1="0" y1="134" x2="958" y2="134"/>
  <text className={s.rowlabel} x="8" y="170">{translate({id: 'figura.apetite.t16', message: "AP2"})}</text><text className={s.rowsub} x="8" y="190">{translate({id: 'figura.apetite.t17', message: "Humano por amostra"})}</text><text className={s.rowsub} x="8" y="208">{translate({id: 'figura.apetite.t18', message: "e por excepção"})}</text>
  <rect className={s.step_p} x="178" y="154" width="116" height="44" rx="6"/><text className={s.ts} x="236" y="181" textAnchor="middle">{translate({id: 'figura.apetite.t19', message: "lê"})}</text>
  <path className={s.arrow} d="M294,176 H301" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="302" y="154" width="116" height="44" rx="6"/><text className={s.ts} x="360" y="181" textAnchor="middle">{translate({id: 'figura.apetite.t20', message: "escreve"})}</text>
  <path className={s.arrow} d="M418,176 H425" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="426" y="154" width="116" height="44" rx="6"/><text className={s.ts} x="484" y="181" textAnchor="middle">{translate({id: 'figura.apetite.t21', message: "verifica"})}</text>
  <path className={s.arrow} d="M542,176 H549" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step_p} x="550" y="154" width="116" height="44" rx="6" style={{strokeDasharray: '5 4'}}/><text className={s.ts} x="608" y="173" textAnchor="middle">{translate({id: 'figura.apetite.t22', message: "revê a amostra"})}</text><text className={s.ts} x="608" y="190" textAnchor="middle">{translate({id: 'figura.apetite.t23', message: "e as excepções"})}</text>
  <path className={s.arrow} d="M666,176 H673" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step_p} x="674" y="154" width="116" height="44" rx="6"/><text className={s.ts} x="732" y="181" textAnchor="middle">{translate({id: 'figura.apetite.t24', message: "aprova"})}</text>
  <text className={s.tf} x="856" y="181" textAnchor="middle">{translate({id: 'figura.apetite.t25', message: "—"})}</text>
  <line className={s.sep} x1="0" y1="234" x2="958" y2="234"/>
  <text className={s.rowlabel} x="8" y="270">{translate({id: 'figura.apetite.t26', message: "AP3"})}</text><text className={s.rowsub} x="8" y="290">{translate({id: 'figura.apetite.t27', message: "Humano nos critérios"})}</text><text className={s.rowsub} x="8" y="308">{translate({id: 'figura.apetite.t28', message: "e no mandato"})}</text>
  <rect className={s.step_p} x="178" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="236" y="281" textAnchor="middle">{translate({id: 'figura.apetite.t29', message: "revê e regista"})}</text>
  <path className={s.arrow} d="M294,276 H301" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="302" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="360" y="281" textAnchor="middle">{translate({id: 'figura.apetite.t30', message: "escreve"})}</text>
  <path className={s.arrow} d="M418,276 H425" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="426" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="484" y="281" textAnchor="middle">{translate({id: 'figura.apetite.t31', message: "verifica"})}</text>
  <path className={s.arrow} d="M542,276 H549" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="550" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="608" y="273" textAnchor="middle">{translate({id: 'figura.apetite.t32', message: "merge pelos"})}</text><text className={s.ts} x="608" y="290" textAnchor="middle">{translate({id: 'figura.apetite.t33', message: "critérios"})}</text>
  <path className={s.arrow} d="M666,276 H673" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step} x="674" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="732" y="273" textAnchor="middle">{translate({id: 'figura.apetite.t34', message: "promove pelos"})}</text><text className={s.ts} x="732" y="290" textAnchor="middle">{translate({id: 'figura.apetite.t35', message: "critérios"})}</text>
  <path className={s.arrow} d="M790,276 H797" markerEnd="url(#apetite-ah2)"/>
  <rect className={s.step_p} x="798" y="254" width="116" height="44" rx="6"/><text className={s.ts} x="856" y="273" textAnchor="middle">{translate({id: 'figura.apetite.t36', message: "revê a amostra"})}</text><text className={s.ts} x="856" y="290" textAnchor="middle">{translate({id: 'figura.apetite.t37', message: "depois"})}</text>
  <rect className={s.step_p} x="426" y="314" width="364" height="30" rx="6"/><text className={s.ts} x="608" y="334" textAnchor="middle">{translate({id: 'figura.apetite.t38', message: "antes: aprova os critérios e o mandato"})}</text>
  <path className={s.arrow_dash} d="M608,314 V300" markerEnd="url(#apetite-ah2)"/>
  <line className={s.sep} x1="0" y1="354" x2="958" y2="354"/>
  <rect className={s.box} x="8" y="370" width="942" height="44" rx="6"/><text className={s.t} x="28" y="397">{translate({id: 'figura.apetite.t39', message: "Classes sensíveis (autenticação, criptografia, critérios e testes existentes, …): sempre AP1, seja qual for o grau"})}</text>
  <rect className={s.step_p} x="8" y="430" width="18" height="18" rx="3"/><text className={s.tf} x="34" y="444">{translate({id: 'figura.apetite.t40', message: "uma pessoa decide aqui"})}</text><rect className={s.step} x="200" y="430" width="18" height="18" rx="3"/><text className={s.tf} x="226" y="444">{translate({id: 'figura.apetite.t41', message: "automático, pelos critérios aprovados"})}</text>
</svg>
      </div>
    </figure>
  );
}
