/**
 * Prepara as fotos dos casos clínicos para o comparador "antes/depois".
 *  - Separa as imagens combinadas (caso 6 e 7) em duas.
 *  - Corta tudo para o mesmo enquadramento 3:2 (centrado).
 *  - Aplica a MESMA correção às duas fotos de cada caso (vermelhos
 *    ligeiramente contidos, um pouco mais de luz), para que a comparação continue honesta.
 *
 * Uso: node scripts/prepare-cases.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SRC = "public/images/casos";
const OUT = "public/images/casos/ed";
const W = 1200;
const H = 800;
mkdirSync(OUT, { recursive: true });

/** Linha (px) onde cada imagem combinada é dividida: cima = antes, baixo = depois. */
const combined = { 6: 486, 7: 602 };

/** Recortes manuais para igualar a escala entre antes e depois (px na imagem original). */
const crops = { "3-depois": { left: 250, top: 215, width: 700, height: 467 } };

function grade(img) {
  return img
    .modulate({ saturation: 0.88, brightness: 1.03 })
    .resize(W, H, { fit: "cover", position: "centre" })
    .sharpen({ sigma: 0.6 })
    .jpeg({ quality: 82, mozjpeg: true, chromaSubsampling: "4:4:4" });
}

for (const id of [1, 2, 3, 4, 5]) {
  for (const k of ["antes", "depois"]) {
    const src = sharp(`${SRC}/caso${id}-${k}.jpg`);
    const crop = crops[`${id}-${k}`];
    await grade(crop ? sharp(await src.extract(crop).toBuffer()) : src).toFile(`${OUT}/caso${id}-${k}.jpg`);
  }
}

for (const [id, split] of Object.entries(combined)) {
  const file = `${SRC}/caso${id}-combinado.jpg`;
  const { width, height } = await sharp(file).metadata();
  const halves = {
    antes: { left: 0, top: 0, width, height: split },
    depois: { left: 0, top: split, width, height: height - split },
  };
  for (const [k, region] of Object.entries(halves)) {
    // dois passos: no mesmo pipeline o sharp aplicaria o trim antes do extract
    const half = await sharp(file).extract(region).toBuffer();
    const buf = await sharp(half).trim({ background: "#ffffff", threshold: 40 }).toBuffer();
    await grade(sharp(buf)).toFile(`${OUT}/caso${id}-${k}.jpg`);
  }
}

console.log("Casos preparados em", OUT);
