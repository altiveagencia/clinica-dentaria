/** Geometria do monograma "BT" (igual a components/ArcMark.tsx), partilhada pelos scripts. */
export const P = {
  arch: "M8 60V32a24 24 0 0 1 48 0v28",
  b: "M16.5 54V28H23a6 6 0 0 1 0 12h-6.5H24a7 7 0 0 1 0 14Z",
  t: "M39.5 32.5V54",
  wire: "M30 30h19",
  brackets: [31.9, 37.9, 43.9],
};

/** Monograma em coordenadas 0–64. `accent` pinta fio e brackets. */
export function markSvg(color, { weight = 2.4, accent = color } = {}) {
  return `<g fill="none" stroke="${color}" stroke-width="${weight}" stroke-linejoin="round">
    <path d="${P.arch}"/><path d="${P.b}"/><path d="${P.t}"/>
    <path d="${P.wire}" stroke="${accent}" stroke-width="${weight * 0.5}" stroke-linecap="round"/>
  </g>
  <g fill="${accent}">${P.brackets.map((x) => `<rect x="${x}" y="28" width="3.2" height="4" rx=".7"/>`).join("")}</g>`;
}
