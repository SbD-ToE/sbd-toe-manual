// manuals_src/src/theme/DocCardList/index.tsx
// Swizzle em modo *wrap* de @theme/DocCardList (n63, maquete M4): no índice das políticas (/sbd-toe/assets/policies,
// a página gerada da categoria), os cartões passam à grelha filtrável por capítulo de src/components/Praticante.
// Em todas as outras listas de cartões, o componente do tema fica como está.
import React, {type ReactNode} from 'react';
import DocCardList from '@theme-original/DocCardList';
import type DocCardListType from '@theme/DocCardList';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {IndicePoliticas} from '@site/src/components/Praticante';

type Props = WrapperProps<typeof DocCardListType>;

export default function DocCardListWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  const {siteConfig} = useDocusaurusContext();
  // tira o baseUrl do locale ("/en/" em EN), como o MDXContent
  const path = (pathname.startsWith(siteConfig.baseUrl) ? `/${pathname.slice(siteConfig.baseUrl.length)}` : pathname).replace(/\/$/, '');
  if (path === '/sbd-toe/assets/policies' && props.items) return <IndicePoliticas items={props.items as never} />;
  return <DocCardList {...props} />;
}
