import React, {type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import s from './Figuras.module.css';

// Figura de referência (sprint visual, fase B, maquete PontoDeTroca). Desenhada em SVG à largura da coluna de texto (958 px);
// os rótulos estão em translate() e passam ao code.json do EN. O texto da página diz o essencial (o KG não lê figuras).
// Abaixo de ~760 px a figura desliza na horizontal em vez de encolher (regras de uso: texto ≥ 12 px).

export default function PontoDeTroca(): ReactNode {
  return (
    <figure className={s.figura}>
      <div className={s.rolo}>
        <svg viewBox="0 0 958 300" className={s.svg} role="img" aria-label={translate({id: 'figura.pontoTroca.aria', message: "O código chama um ponto de troca que escolhe o mecanismo; os dados guardam o identificador do mecanismo"})}>
  <defs><marker id="pontoTroca-ah3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" className={s.arrowhead}/></marker></defs>
  <rect className={s.box} x="8" y="40" width="200" height="64" rx="6"/>
  <text className={s.tb} x="108" y="68" textAnchor="middle">{translate({id: 'figura.pontoTroca.t01', message: "Código da aplicação"})}</text>
  <text className={s.tm} x="108" y="90" textAnchor="middle">{translate({id: 'figura.pontoTroca.t02', message: "cifrar · assinar · verificar"})}</text>
  <rect className={s.box} x="8" y="178" width="200" height="64" rx="6"/>
  <text className={s.tb} x="108" y="206" textAnchor="middle">{translate({id: 'figura.pontoTroca.t03', message: "Configuração"})}</text>
  <text className={s.tm} x="108" y="228" textAnchor="middle">{translate({id: 'figura.pontoTroca.t04', message: "qual mecanismo está activo"})}</text>
  <path className={s.arrow} d="M208,72 C250,72 260,120 300,128" markerEnd="url(#pontoTroca-ah3)"/>
  <path className={s.arrow} d="M208,210 C250,210 260,160 300,152" markerEnd="url(#pontoTroca-ah3)"/>
  <rect className={s.box_accent} x="302" y="100" width="220" height="80" rx="6"/>
  <text className={s.tb} x="412" y="134" textAnchor="middle">{translate({id: 'figura.pontoTroca.t05', message: "Ponto de troca"})}</text>
  <text className={s.tm} x="412" y="156" textAnchor="middle">{translate({id: 'figura.pontoTroca.t06', message: "um só sítio no código"})}</text>
  <path className={s.arrow} d="M522,124 H586" markerEnd="url(#pontoTroca-ah3)"/>
  <rect className={s.box} x="588" y="70" width="170" height="56" rx="6"/>
  <text className={s.t} x="673" y="96" textAnchor="middle">{translate({id: 'figura.pontoTroca.t07', message: "Mecanismo actual"})}</text>
  <text className={s.tf} x="673" y="114" textAnchor="middle">{translate({id: 'figura.pontoTroca.t08', message: "algoritmo e chave"})}</text>
  <path className={s.arrow_dash} d="M522,160 H586" markerEnd="url(#pontoTroca-ah3)"/>
  <rect className={s.box} x="588" y="154" width="170" height="56" rx="6" style={{strokeDasharray: '5 4'}}/>
  <text className={s.t} x="673" y="180" textAnchor="middle">{translate({id: 'figura.pontoTroca.t09', message: "Mecanismo novo"})}</text>
  <text className={s.tf} x="673" y="198" textAnchor="middle">{translate({id: 'figura.pontoTroca.t10', message: "troca sem mudar o código"})}</text>
  <path className={s.arrow} d="M758,98 H806" markerEnd="url(#pontoTroca-ah3)"/>
  <rect className={s.box} x="808" y="70" width="142" height="140" rx="6"/>
  <text className={s.tb} x="879" y="110" textAnchor="middle">{translate({id: 'figura.pontoTroca.t11', message: "Dados"})}</text>
  <text className={s.tm} x="879" y="132" textAnchor="middle">{translate({id: 'figura.pontoTroca.t12', message: "e mensagens"})}</text>
  <text className={s.tm} x="879" y="154" textAnchor="middle">{translate({id: 'figura.pontoTroca.t13', message: "com o id do"})}</text>
  <text className={s.tm} x="879" y="176" textAnchor="middle">{translate({id: 'figura.pontoTroca.t14', message: "mecanismo"})}</text>
  <path className={s.arrow_dash} d="M879,210 V262 H412 V182" markerEnd="url(#pontoTroca-ah3)"/>
  <text className={s.tf} x="645" y="282" textAnchor="middle">{translate({id: 'figura.pontoTroca.t15', message: "na leitura, o id escolhe o mecanismo: dados antigos continuam legíveis"})}</text>
</svg>
      </div>
    </figure>
  );
}
