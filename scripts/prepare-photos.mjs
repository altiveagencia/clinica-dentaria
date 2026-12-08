/**
 * Fotografias do site a partir dos originais (assets/originais, não publicados).
 * Os originais vêm do iPhone com rotação EXIF → .rotate() antes de recortar.
 * Recortes manuais (left/top) para manter o rosto do Dr. no centro ótico de cada formato.
 * As imagens anteriores (600×900 ampliada, etc.) ficam em assets/originais/anteriores.
 *
 * Uso: node scripts/prepare-photos.mjs  (depois: node scripts/make-og.mjs)
 */
import sharp from "sharp";

const jobs = [
  // Topo: 2:3
  { from: "dr-blancard-jaleco-claro.jpg", to: "dr-blancard-consultorio.jpg", crop: { left: 307, top: 0, width: 1200, height: 1800 }, size: [1200, 1800] },
  // Sobre: 2:3
  { from: "dr-blancard-jaleco-marinho.jpg", to: "dr-blancard-retrato.jpg", crop: { left: 16, top: 0, width: 1344, height: 2016 }, size: [1000, 1500] },
  // Clínica: 4:5
  { from: "atendimento-scanner.jpg", to: "clinica-atendimento.jpg", crop: { left: 0, top: 40, width: 1512, height: 1890 }, size: [1080, 1350] },
  { from: "planejamento-angel.jpg", to: "clinica-planejamento.jpg", crop: { left: 0, top: 110, width: 1512, height: 1890 }, size: [1080, 1350] },
  { from: "consultorio-cadeira.jpg", to: "clinica-estrutura.jpg", crop: { left: 0, top: 30, width: 1512, height: 1890 }, size: [1080, 1350] },
];

for (const j of jobs) {
  const rotated = await sharp(`assets/originais/${j.from}`).rotate().toBuffer();
  await sharp(rotated)
    .extract(j.crop)
    .resize(j.size[0], j.size[1], { kernel: "lanczos3" })
    .sharpen({ sigma: 0.5 })
    .jpeg({ quality: 82, mozjpeg: true })
    .withMetadata({ exif: {} })
    .toFile(`public/images/${j.to}`);
  console.log(`public/images/${j.to} → ${j.size.join("×")}`);
}
