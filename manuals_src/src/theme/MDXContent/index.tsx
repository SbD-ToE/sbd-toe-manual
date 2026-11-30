// manuals_src/src/theme/MDXContent/index.tsx
// Swizzle em modo *wrap* (safe) de @theme/MDXContent (M-26): põe o rótulo de
// secção (DocEyebrow) antes do conteúdo, e por isso acima do H1 do documento.
// Nas portas de entrada (n62) põe também no <html> a classe da página e os padrões
// de custom.css §14 que ela liga (sl-pg-tldr, sl-pg-toe, sl-pg-crosscheck; e, no n63, sl-pg-papel, sl-pg-checklist e
// sl-pg-politica; no n64, as de leitura longa); as outras páginas não mudam.
import React, {type ReactNode} from 'react';
import MDXContent from '@theme-original/MDXContent';
import type MDXContentType from '@theme/MDXContent';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {HtmlClassNameProvider} from '@docusaurus/theme-common';
import DocEyebrow from '@site/src/components/DocEyebrow';

type Props = WrapperProps<typeof MDXContentType>;

// caminho PT (sem o /en/ do locale) → classes da página
function classesDaPagina(path: string): string | null {
  const p = path.replace(/\/$/, '');
  if (p === '/sbd-toe/tldr' || p === '/tldr') return 'sl-pg-tldr sl-p-cartoes';
  if (p === '/sbd-toe/teory-of-everything/intro') return 'sl-pg-toe sl-p-pullquote';
  if (p === '/sbd-toe/cross-check-normativo/intro') return 'sl-pg-crosscheck';
  // páginas do praticante (n63): papéis com o acordeão (P-11), checklists (P-12, e a impressão limpa) e políticas
  if (/^\/sbd-toe\/sbd-manual\/fundamentos\/roles-responsabilidades\/(?!intro$)[^/]+$/.test(p)) return 'sl-pg-papel sl-p-acordeao';
  if (/^\/sbd-toe\/sbd-manual\/[^/]+\/canon\/checklist-revisao$/.test(p)) return 'sl-pg-checklist';
  if (/^\/sbd-toe\/assets\/policies\/policy-[^/]+$/.test(p)) return 'sl-pg-politica';
  // leitura longa (n64): intros dos capítulos, macro-processos (P-11), requisitos aplicáveis e exemplo-playbook do
  // cross-check (P-13), FAQ (P-11), Sobre, Licenciamento, Como usar e o quickstart do MCP
  if (/^\/sbd-toe\/sbd-manual\/(?!fundamentos\/)[^/]+\/intro$/.test(p)) return 'sl-pg-intro';
  if (p === '/sbd-toe/sbd-manual/fundamentos/macro-processos') return 'sl-pg-mp sl-p-acordeao';
  if (p === '/sbd-toe/sbd-manual/fundamentos/como-usar') return 'sl-pg-comousar';
  if (/^\/sbd-toe\/cross-check-normativo\/[^/]+\/requisitos-aplicaveis$/.test(p)) return 'sl-pg-requisitos sl-p-tabela';
  if (/^\/sbd-toe\/cross-check-normativo\/exemplo-playbook(\/[^/]+)?$/.test(p)) return 'sl-pg-playbook sl-p-tabela';
  if (p === '/sbd-toe/assets/mcp/quickstart') return 'sl-pg-mcp-quick';
  if (p === '/faq') return 'sl-pg-faq sl-p-acordeao';
  if (p === '/about') return 'sl-pg-sobre';
  if (p === '/licenciamento') return 'sl-pg-licenca';
  return null;
}

export default function MDXContentWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  // tira o baseUrl do locale ("/en/" em EN), como o DocEyebrow
  const path = pathname.startsWith(siteConfig.baseUrl) ? `/${pathname.slice(siteConfig.baseUrl.length)}` : pathname;
  const classes = classesDaPagina(path);
  const conteudo = (
    <>
      <DocEyebrow />
      <MDXContent {...props} />
    </>
  );
  return classes ? <HtmlClassNameProvider className={classes}>{conteudo}</HtmlClassNameProvider> : conteudo;
}
