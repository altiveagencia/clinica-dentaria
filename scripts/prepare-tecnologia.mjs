// Fotos da secção "Tecnologia e conforto" (fornecidas pelo cliente em 05/12/2026).
// Recorte 4:5, 1000×1250, mesmo acabamento de cor. Uso: node scripts/prepare-tecnologia.mjs <pasta>
import sharp from "sharp";
import path from "node:path";
const dir = process.argv[2];
const jobs = [
  { file: "9c2980e5-image.jpg", out: "airflow.jpg" },
  { file: "9c140ffc-image.jpg", out: "coroas.jpg" },
  { file: "455b507e-image.jpg", out: "angel-aligner.jpg" },
  // a agulha está à esquerda: recorte encostado à esquerda para não a cortar
  { file: "6f81af3d-image.jpg", out: "anestesia.jpg", position: "left" },
];
for (const j of jobs) {
  const img = sharp(path.join(dir, j.file));
  const { width, height } = await img.metadata();
  const w = Math.min(width, Math.floor(height * 0.8));
  const h = Math.min(height, Math.round(w / 0.8));
  const left = j.position === "left" ? Math.round((width - w) * 0.25) : Math.round((width - w) / 2);
  await img
    .extract({ left, top: Math.round((height - h) / 2), width: w, height: h })
    .resize(1000, 1250, { fit: "cover" })
    .modulate({ saturation: 0.94 })
    .jpeg({ quality: 86, mozjpeg: true })
    .toFile(path.join("public/images/tecnologia", j.out));
  console.log("ok", j.out, `${width}x${height}`);
}
