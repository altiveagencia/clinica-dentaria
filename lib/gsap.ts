/**
 * Ponto único de carregamento do GSAP + ScrollTrigger (import dinâmico: nada no arranque).
 *
 * Ao registar-se, o ScrollTrigger arranca um ciclo de requestAnimationFrame vazio e
 * infinito (correção para o Firefox). Nos outros browsers esse ciclo obriga a página a
 * refazer estilos e pintura em TODOS os frames, mesmo parada — custo real em telemóveis
 * fracos. Fora do Firefox, o pedido feito durante o registo é ignorado e o ciclo nunca
 * começa; tudo o resto do GSAP fica igual.
 */
type Gsap = typeof import("gsap")["gsap"];
type ST = typeof import("gsap/ScrollTrigger")["ScrollTrigger"];

let loading: Promise<{ gsap: Gsap; ScrollTrigger: ST }> | undefined;

export function loadScrollTrigger() {
  loading ??= Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
    const raf = window.requestAnimationFrame;
    if (!/firefox/i.test(navigator.userAgent)) window.requestAnimationFrame = () => 0;
    try {
      gsap.registerPlugin(ScrollTrigger);
    } finally {
      window.requestAnimationFrame = raf;
    }
    // A barra de endereço do telemóvel não deve recalcular os gatilhos a cada scroll
    ScrollTrigger.config({ ignoreMobileResize: true });
    return { gsap, ScrollTrigger };
  });
  return loading;
}
