// Módulo de cliente do plugin cobertura (fatia n77, D8 b): a linha do catálogo aberta por #req-<id>.
// O :target do CSS (custom.css §19) só se aplica quando a página carrega a frio; numa navegação do cliente (uma etiqueta de
// requisito da secção #cobertura, por exemplo) o pushState não muda o :target, e o tema fazia o scroll antes de a página
// assentar, com a linha a meio do ecrã. Aqui, depois de cada mudança de rota, a linha ganha a classe sl-req-alvo (a mesma
// marca do :target) e volta a fazer scroll até ela, já com a página desenhada.
export function onRouteDidUpdate({location}) {
  if (typeof document === 'undefined') return;
  document.querySelectorAll('.sl-req-alvo').forEach((el) => el.classList.remove('sl-req-alvo'));
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id.startsWith('req-')) return;
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    if (!el || el.tagName !== 'TR') return;
    el.classList.add('sl-req-alvo');
    el.scrollIntoView();
  });
}
