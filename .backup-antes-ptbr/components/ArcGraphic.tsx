/**
 * "O Arco" — assinatura gráfica da marca.
 * Contornos concêntricos à moldura em arco + 13 pontos (dentes) que,
 * na entrada, partem desalinhados e assentam no arco (CSS: "Entrada da hero").
 * Coordenadas no espaço da moldura (500 × 720, raio do topo = 250).
 */
const W = 500;
const H = 720;
const R = W / 2;
const PAD = 90;

function archPath(offset: number) {
  const r = R + offset;
  const left = -offset;
  const right = W + offset;
  return `M${left} ${H + 40}V${R}A${r} ${r} 0 0 1 ${right} ${R}V${H + 40}`;
}

const DOT_OFFSET = 58;
export const ARC_DOTS = Array.from({ length: 13 }, (_, i) => {
  const a = Math.PI + (i / 12) * Math.PI;
  // desalinhamento determinístico (igual no servidor e no cliente) para a entrada em CSS
  const s1 = Math.sin((i + 1) * 12.9898) * 43758.5453;
  const s2 = Math.sin((i + 1) * 78.233) * 12345.6789;
  return {
    cx: +(R + Math.cos(a) * (R + DOT_OFFSET)).toFixed(2),
    cy: +(R + Math.sin(a) * (R + DOT_OFFSET)).toFixed(2),
    dx: Math.round(((s1 - Math.floor(s1)) * 2 - 1) * 34),
    dy: Math.round(((s2 - Math.floor(s2)) * 2 - 1) * 26 + 14),
  };
});

export function ArcGraphic({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`${-PAD} ${-PAD} ${W + PAD * 2} ${H + PAD}`}
      preserveAspectRatio="xMidYMid meet"
      className={className}
      style={{
        left: `${(-PAD / W) * 100}%`,
        top: `${(-PAD / H) * 100}%`,
        width: `${((W + PAD * 2) / W) * 100}%`,
        height: `${((H + PAD) / H) * 100}%`,
      }}
      fill="none"
    >
      <g data-arc-lines>
        {[20, DOT_OFFSET].map((o, i) => (
          <path
            key={o}
            d={archPath(o)}
            pathLength={1}
            data-reveal="draw"
            style={{ "--i": i } as React.CSSProperties}
            stroke={i === 0 ? "rgba(28,27,25,0.22)" : "var(--color-champagne)"}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
      <g data-arc-dots className="text-champagne">
        {ARC_DOTS.map((d, i) => (
          <circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r={i === 6 ? 5 : 3.4}
            fill={i === 6 ? "var(--color-graphite)" : "var(--color-porcelain)"}
            stroke="var(--color-champagne)"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            data-reveal="dot"
            style={{ "--dx": `${d.dx}px`, "--dy": `${d.dy}px`, "--c": Math.abs(i - 6) } as React.CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
