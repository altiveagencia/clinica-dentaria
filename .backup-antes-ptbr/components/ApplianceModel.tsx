import type { ApplianceKind } from "@/lib/content";

/**
 * Modelo ilustrado de uma arcada superior (vista frontal) com o aparelho escolhido.
 * O alinhamento é controlado por uma única variável CSS `--p` (0 = desalinhado,
 * 1 = alinhado) definida no contentor: cada dente interpola o seu desvio em CSS,
 * sem re-renderizações React por frame.
 */

const W = 640;
const H = 300;

// Larguras/alturas dos dentes (pré-molar → central → pré-molar)
const widths = [44, 48, 52, 56, 66, 66, 56, 52, 48, 44];
const heights = [100, 108, 126, 114, 136, 136, 114, 126, 108, 100];
// Desvio inicial de cada dente (dx px, dy px, rotação °) — "antes"
const offsets: [number, number, number][] = [
  [5, -6, 7],
  [-6, 7, -8],
  [9, -12, 13],
  [-11, 9, -12],
  [5, 7, 7],
  [-7, -9, -10],
  [11, 5, 12],
  [-9, -7, -8],
  [6, 9, 9],
  [-5, -4, -6],
];

const GAP = 3;
const total = widths.reduce((a, b) => a + b, 0) + GAP * (widths.length - 1);
const X0 = (W - total) / 2;

function incisalY(cx: number) {
  const t = (cx - W / 2) / (W / 2);
  return 268 - 26 * t * t; // curva do sorriso: centro mais baixo
}

type Tooth = { x: number; w: number; h: number; top: number; bottom: number; cx: number; by: number };

function buildTeeth(kids: boolean): Tooth[] {
  let x = X0;
  return widths.map((w0, i) => {
    const w = kids ? w0 * 0.84 : w0;
    const h = kids ? heights[i] * 0.78 : heights[i];
    const slot = w0 + GAP;
    const xx = kids ? x + (slot - w) / 2 : x;
    const cx = xx + w / 2;
    const bottom = incisalY(cx);
    const top = bottom - h;
    x += slot;
    return { x: xx, w, h, top, bottom, cx, by: bottom - h * 0.46 };
  });
}

function toothPath({ x, w, top, bottom }: Tooth) {
  const r = Math.min(10, w * 0.2);
  return [
    `M${x + w * 0.12} ${top + 10}`,
    `Q${x + w * 0.5} ${top - 8} ${x + w * 0.88} ${top + 10}`,
    `L${x + w - 1.5} ${bottom - r}`,
    `Q${x + w} ${bottom} ${x + w - r} ${bottom}`,
    `L${x + r} ${bottom}`,
    `Q${x} ${bottom} ${x + 1.5} ${bottom - r}`,
    "Z",
  ].join(" ");
}

/** Curva suave (Catmull-Rom → Bézier) por uma lista de pontos. */
function smooth(points: [number, number][]) {
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

const ADULT = buildTeeth(false);
const KIDS = buildTeeth(true);

function gumPath(teeth: Tooth[]) {
  const first = teeth[0];
  const last = teeth[teeth.length - 1];
  const xl = first.x - 34;
  const xr = last.x + last.w + 34;
  const pts: [number, number][] = [
    [xr, last.top + 40],
    ...teeth
      .slice()
      .reverse()
      .map((t) => [t.cx, t.top + 24] as [number, number]),
    [xl, first.top + 40],
  ];
  const edge = smooth(pts).replace(/^M\S+ \S+/, "");
  const topY = Math.min(...teeth.map((t) => t.top)) - 62;
  // cúpula orgânica por cima da arcada + contorno festonado junto aos dentes
  return `M${xl} ${first.top + 40} C${xl - 18} ${topY + 40} ${W / 2 - 170} ${topY} ${W / 2} ${topY} C${W / 2 + 170} ${topY} ${xr + 18} ${topY + 40} ${xr} ${last.top + 40}${edge} Z`;
}

function Bracket({ t, kind }: { t: Tooth; kind: "metal" | "ceramic" }) {
  const s = Math.min(21, t.w * 0.4);
  const x = t.cx - s / 2;
  const y = t.by - s / 2;
  const metal = kind === "metal";
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={s}
        height={s}
        rx={3}
        fill={metal ? "url(#metal)" : "rgba(255,255,255,0.9)"}
        stroke={metal ? "#8d939b" : "#cbbfb1"}
        strokeWidth="1"
      />
      {/* aletas */}
      <rect x={x + 2.5} y={y + s * 0.32} width={s - 5} height={s * 0.36} rx={1.5} fill={metal ? "#a9afb7" : "rgba(230,221,210,0.9)"} />
      {/* ranhura do fio */}
      <rect x={x + 1} y={y + s * 0.46} width={s - 2} height={s * 0.08} fill={metal ? "#6f757d" : "#c9bcae"} />
      {/* ligadura elástica */}
      <rect
        x={x - 1.2}
        y={y - 1.2}
        width={s + 2.4}
        height={s + 2.4}
        rx={s * 0.42}
        fill="none"
        stroke={metal ? "rgba(120,128,138,0.55)" : "rgba(255,255,255,0.75)"}
        strokeWidth="1.6"
      />
      <rect x={x + 3} y={y + 2.5} width={s * 0.3} height={1.6} rx={0.8} fill="#fff" opacity={metal ? 0.85 : 0.6} />
    </g>
  );
}

export function ApplianceModel({ kind, title }: { kind: ApplianceKind; title: string }) {
  const kids = kind === "kids";
  const teeth = kids ? KIDS : ADULT;
  const wire = smooth([
    [teeth[0].x - 10, teeth[0].by + 4],
    ...teeth.map((t) => [t.cx, t.by] as [number, number]),
    [teeth[teeth.length - 1].x + teeth[teeth.length - 1].w + 10, teeth[teeth.length - 1].by + 4],
  ]);
  // Arco de Hawley (infantil): fio vestibular de canino a canino com alças
  const c1 = teeth[2];
  const c2 = teeth[7];
  const hawleyY = (i: number) => teeth[i].bottom - teeth[i].h * 0.34;
  const hawley = `M${c1.x + 4} ${c1.top + 18} C${c1.x - 10} ${hawleyY(2) + 10} ${c1.cx - 12} ${hawleyY(2) + 18} ${c1.cx + 4} ${hawleyY(2)} ${smooth(
    teeth.slice(3, 7).map((t) => [t.cx, hawleyY(teeth.indexOf(t))] as [number, number]),
  ).replace(/^M/, "L")} L${c2.cx - 4} ${hawleyY(7)} C${c2.cx + 12} ${hawleyY(7) + 18} ${c2.x + c2.w + 10} ${hawleyY(7) + 10} ${c2.x + c2.w - 4} ${c2.top + 18}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Ilustração: ${title}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
      <defs>
        <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f2f4f6" />
          <stop offset="0.45" stopColor="#c3c8ce" />
          <stop offset="1" stopColor="#8f959d" />
        </linearGradient>
        <linearGradient id="tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3ece1" />
          <stop offset="0.55" stopColor="#fdfbf7" />
          <stop offset="1" stopColor="#f6f1e9" />
        </linearGradient>
        <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        {/* Volume: sombra lateral (dente "cilíndrico"), colo mais quente, bordo incisal translúcido */}
        <linearGradient id="tooth-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8a7460" stopOpacity="0.22" />
          <stop offset="0.22" stopColor="#8a7460" stopOpacity="0" />
          <stop offset="0.78" stopColor="#8a7460" stopOpacity="0" />
          <stop offset="1" stopColor="#8a7460" stopOpacity="0.26" />
        </linearGradient>
        <linearGradient id="tooth-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9b99a" stopOpacity="0.45" />
          <stop offset="0.28" stopColor="#d9b99a" stopOpacity="0" />
          <stop offset="0.84" stopColor="#c9d3da" stopOpacity="0" />
          <stop offset="1" stopColor="#b9c6cf" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="gum" cx="0.5" cy="0.95" r="0.75">
          <stop offset="0" stopColor="#f1d9d2" />
          <stop offset="0.6" stopColor="#e6c5bc" />
          <stop offset="1" stopColor="#d7aea4" />
        </radialGradient>
        <radialGradient id="floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1c1b19" stopOpacity="0.16" />
          <stop offset="1" stopColor="#1c1b19" stopOpacity="0" />
        </radialGradient>
        <clipPath id="teeth-clip">
          {teeth.map((t, i) => (
            <path key={i} d={toothPath(t)} />
          ))}
        </clipPath>
      </defs>

      {/* Sombra de contacto (gradiente, sem filtros) */}
      <ellipse cx={W / 2} cy={H - 14} rx={W * 0.4} ry={16} fill="url(#floor)" />

      {/* Gengiva */}
      <path d={gumPath(teeth)} fill="url(#gum)" />
      <path d={gumPath(teeth)} fill="none" stroke="#cfa298" strokeWidth="1" />

      {/* Dentes (+ peças que se movem com cada dente) */}
      {teeth.map((t, i) => {
        const [dx, dy, r] = kind === "retainer" ? offsets[i].map((v) => v * 0.7) : offsets[i];
        return (
          <g
            key={`${kind}-${i}`}
            className="model-tooth"
            style={{ "--dx": dx, "--dy": dy, "--r": r } as React.CSSProperties}
          >
            <path d={toothPath(t)} fill="url(#tooth)" stroke="#d8cdbf" strokeWidth="1" />
            <path d={toothPath(t)} fill="url(#tooth-depth)" />
            <path d={toothPath(t)} fill="url(#tooth-side)" />
            <path
              d={`M${t.x + t.w * 0.3} ${t.top + 18} Q${t.x + t.w * 0.26} ${t.top + t.h * 0.55} ${t.x + t.w * 0.34} ${t.bottom - 14}`}
              stroke="#fff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.8"
              fill="none"
            />
            {(kind === "metal" || kind === "ceramic") && <Bracket t={t} kind={kind} />}
            {kind === "aligner" && (
              <path
                d={toothPath({ ...t, x: t.x - 2.5, w: t.w + 5, top: t.top + 4, bottom: t.bottom + 3 })}
                fill="rgba(228,240,248,0.38)"
                stroke="rgba(140,165,185,0.55)"
                strokeWidth="1.4"
              />
            )}
          </g>
        );
      })}

      {/* Fio ideal (fixos), por cima dos braquetes: os dentes "assentam" nele à medida que --p → 1 */}
      {(kind === "metal" || kind === "ceramic") && (
        <path
          d={wire}
          fill="none"
          stroke={kind === "metal" ? "#9aa1a9" : "rgba(255,255,255,0.95)"}
          strokeWidth={kind === "metal" ? 2.2 : 1.6}
          className="model-wire"
          pathLength={1}
        />
      )}
      {kind === "metal" && (
        <path d={wire} fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="0.7" transform="translate(0 -0.8)" className="model-wire" pathLength={1} />
      )}

      {/* Brilho do alinhador */}
      {kind === "aligner" && (
        <g clipPath="url(#teeth-clip)">
          <g transform="skewX(-18)">
            <rect className="model-sheen" x={-160} y={0} width={140} height={H} fill="url(#sheen)" />
          </g>
        </g>
      )}

      {/* Aparelho móvel infantil (arco vestibular + grampos) */}
      {kids && (
        <g fill="none" stroke="#a3a9b0" strokeWidth="2.2" strokeLinecap="round" className="model-fade">
          <path d={hawley} />
          {[teeth[0], teeth[teeth.length - 1]].map((t, i) => (
            <path key={i} d={`M${t.x + 2} ${t.top + 16} Q${t.cx} ${t.bottom - t.h * 0.3} ${t.x + t.w - 2} ${t.top + 16}`} />
          ))}
        </g>
      )}

      {/* Contenção fixa: fio fino colado de canino a canino, com pontos de resina */}
      {kind === "retainer" && (
        <g className="model-retainer">
          <path
            d={smooth(teeth.slice(2, 8).map((t) => [t.cx, t.bottom - t.h * 0.28] as [number, number]))}
            fill="none"
            stroke="#a3a9b0"
            strokeWidth="1.6"
          />
          {teeth.slice(2, 8).map((t, i) => (
            <ellipse key={i} cx={t.cx} cy={t.bottom - t.h * 0.28} rx={5} ry={3.6} fill="rgba(255,255,255,0.9)" stroke="#d9cfc4" />
          ))}
        </g>
      )}
    </svg>
  );
}
