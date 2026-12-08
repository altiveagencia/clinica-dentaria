/**
 * Arco com pontos — a assinatura gráfica do site (arco dentário).
 * Os pontos partem desalinhados (--dx/--dy) e assentam no arco quando o
 * contentor tem o estado "alinhado" (ver .arc-dots em globals.css).
 * `stray` deixa um ponto fora do sítio (usado na página 404).
 */
export function ArcDots({
  count = 11,
  stray,
  className = "",
}: {
  count?: number;
  stray?: number;
  className?: string;
}) {
  const W = 240;
  const cx = W / 2;
  const cy = 70;
  const rx = 108;
  const ry = 58;
  const dots = Array.from({ length: count }, (_, i) => {
    const a = Math.PI + (i / (count - 1)) * Math.PI;
    // desalinhamento determinístico (igual no servidor e no cliente)
    const s = Math.sin((i + 1) * 12.9898) * 43758.5453;
    const r1 = s - Math.floor(s);
    const s2 = Math.sin((i + 1) * 78.233) * 12345.6789;
    const r2 = s2 - Math.floor(s2);
    return {
      x: +(cx + Math.cos(a) * rx).toFixed(2),
      y: +(cy + Math.sin(a) * ry).toFixed(2),
      dx: Math.round((r1 - 0.5) * 26),
      dy: Math.round((r2 - 0.3) * 22),
    };
  });
  const mid = Math.floor(count / 2);

  return (
    <svg viewBox={`0 0 ${W} 80`} aria-hidden="true" fill="none" className={`arc-dots overflow-visible ${className}`}>
      <path
        className="arc-dots-line"
        d={`M${cx - rx} ${cy} A${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`}
        pathLength={1}
        stroke="var(--color-champagne)"
        strokeWidth="1"
      />
      {dots.map((d, i) => (
        <circle
          key={i}
          cx={d.x}
          cy={d.y}
          r={i === mid ? 4.5 : 3.2}
          fill={i === mid ? "var(--color-graphite)" : "var(--color-porcelain)"}
          stroke="var(--color-champagne)"
          strokeWidth="1.1"
          data-stray={i === stray ? "" : undefined}
          style={{ "--dx": `${d.dx}px`, "--dy": `${d.dy}px`, "--i": i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}
