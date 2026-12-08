/**
 * PROPOSTA de marca — gera os ficheiros do monograma "BT" (geometria igual a components/ArcMark.tsx):
 *  - app/icon.svg          favicon (traço mais grosso, legível a 16–32 px)
 *  - app/apple-icon.png    ícone do ecrã inicial iOS (180×180)
 *  - public/marca/*.svg    monograma solto, para impressão/redes (grafite e porcelana)
 *
 * Uso: node scripts/make-brand.mjs   (depois: node scripts/make-og.mjs)
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import { markSvg } from "./brand-mark.mjs";

const GRAPHITE = "#1c1b19";
const PORCELAIN = "#f5f1ec";
const CHAMPAGNE = "#b39a74";

const svgDoc = (inner, bg) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${bg ? `<rect width="64" height="64" rx="14" fill="${bg}"/>` : ""}${inner}</svg>`;

// Favicon: fundo porcelana, traço reforçado, ligeiramente reduzido para respirar no quadrado
const favicon = svgDoc(
  `<g transform="translate(5.5 4) scale(.83)">${markSvg(GRAPHITE, { weight: 3.6, accent: GRAPHITE })}</g>`,
  PORCELAIN,
);
await writeFile("app/icon.svg", favicon);

// Ícone iOS: o sistema arredonda os cantos — fundo grafite cheio, fio em champanhe
const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="${GRAPHITE}"/><g transform="translate(9 7) scale(.72)">${markSvg(PORCELAIN, { weight: 2.6, accent: CHAMPAGNE })}</g></svg>`;
await sharp(Buffer.from(apple), { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");

await mkdir("public/marca", { recursive: true });
await writeFile("public/marca/monograma-grafite.svg", svgDoc(markSvg(GRAPHITE, { accent: CHAMPAGNE })));
await writeFile("public/marca/monograma-porcelana.svg", svgDoc(markSvg(PORCELAIN, { accent: CHAMPAGNE })));

console.log("app/icon.svg, app/apple-icon.png e public/marca/*.svg criados");
