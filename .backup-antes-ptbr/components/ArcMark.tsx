/**
 * Monograma "BT" — PROPOSTA de logótipo (a validar pelo Dr. Blancard; ver /marca).
 * O arco é a assinatura do site (arco dentário); as iniciais usam o mesmo traço e a
 * barra do T é um fio ortodôntico com três brackets — o "alinhamento" em miniatura.
 * Geometria pura (sem texto), por isso fica igual em qualquer sistema e em SVG/PNG.
 */
export const MARK_PATHS = {
  arch: "M8 60V32a24 24 0 0 1 48 0v28",
  b: "M16.5 54V28H23a6 6 0 0 1 0 12h-6.5H24a7 7 0 0 1 0 14Z",
  t: "M39.5 32.5V54",
  wire: "M30 30h19",
  brackets: [31.9, 37.9, 43.9],
} as const;

export function ArcMark({
  className = "",
  weight = 2.4,
  title,
  draw = false,
}: {
  className?: string;
  /** espessura do traço (unidades de 64); mais grosso em tamanhos pequenos */
  weight?: number;
  title?: string;
  /** pathLength=1 nos traços, para animações de desenho (stroke-dashoffset 1 → 0) */
  draw?: boolean;
}) {
  const pl = draw ? { pathLength: 1 } : {};
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinejoin="round"
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      <path d={MARK_PATHS.arch} {...pl} />
      <path d={MARK_PATHS.b} {...pl} />
      <path d={MARK_PATHS.t} {...pl} />
      <path d={MARK_PATHS.wire} {...pl} strokeWidth={weight * 0.5} strokeLinecap="round" />
      <g fill="currentColor" stroke="none">
        {MARK_PATHS.brackets.map((x) => (
          <rect key={x} x={x} y={28} width={3.2} height={4} rx={0.7} />
        ))}
      </g>
    </svg>
  );
}
