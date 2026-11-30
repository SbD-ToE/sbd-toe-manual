// manuals_src/src/theme/MDXComponents/index.tsx
// Swizzle em modo *wrap* de @theme/MDXComponents (n62): acrescenta os blocos de src/components/Paineis, que o
// plugin rehype src/plugins/paineis põe no TL;DR, na entrada do cross-check e nas introduções dos regulamentos,
// e os de src/components/Praticante (n63), nas páginas de papel, nas checklists e nas políticas, e os de
// src/components/Leitura (n64), nos macro-processos, nos requisitos aplicáveis do cross-check e no Licenciamento,
// e <CoberturaRegulamento> (n75), que o passo rehype src/plugins/cobertura/rehype.js põe na secção #cobertura,
// e <ObrigacoesCapitulo> (n77), nas intros dos capítulos.
// Nenhum componente do tema muda.
import MDXComponents from '@theme-original/MDXComponents';
import {FaixaFactos, TipoCapitulo, PainelCobertura, FichaRegulamento, ObrigacoesCapitulo} from '@site/src/components/Paineis';
import {FichaPapel, ChecklistResumo, IndiceSeccoes, FichaPolitica} from '@site/src/components/Praticante';
import {FichaMacroProcesso, FiltroRequisitos, FichaLicenca, CondicoesLicenca} from '@site/src/components/Leitura';
import {CoberturaRegulamento} from '@site/src/components/Cobertura';

export default {
  ...MDXComponents,
  FaixaFactos,
  TipoCapitulo,
  PainelCobertura,
  FichaRegulamento,
  ObrigacoesCapitulo,
  FichaPapel,
  ChecklistResumo,
  IndiceSeccoes,
  FichaPolitica,
  FichaMacroProcesso,
  FiltroRequisitos,
  FichaLicenca,
  CondicoesLicenca,
  CoberturaRegulamento,
};
