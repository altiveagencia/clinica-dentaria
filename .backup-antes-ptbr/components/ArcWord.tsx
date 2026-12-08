/**
 * Assinatura tipográfica: um arco fino (curva do sorriso / arco dentário)
 * desenhado por baixo da palavra em itálico dos títulos.
 * Só SVG + stroke-dashoffset (CSS); revela-se com o título (`[data-in]`).
 */
export function ArcWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="arc-word">
      {children}
      <svg aria-hidden="true" viewBox="0 0 100 10" preserveAspectRatio="none" className="arc-word-line">
        <path d="M3 2.5 Q50 11 97 2.5" pathLength={1} />
      </svg>
    </span>
  );
}
