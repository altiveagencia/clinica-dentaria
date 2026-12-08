/**
 * Gera a imagem Open Graph (1200×630) em app/opengraph-image.jpg.
 * Composição: fundo grafite, foto do Dr. Blancard dentro do arco (assinatura do site),
 * monograma "BT" (proposta), nome e especialidade em serifada.
 *
 * Uso: node scripts/make-og.mjs
 */
import sharp from "sharp";
import { markSvg } from "./brand-mark.mjs";

const W = 1200;
const H = 630;
const ARC_W = 380;
const ARC_H = 540;
const ARC_X = W - ARC_W - 90;
const ARC_Y = H - ARC_H;

const arcMask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${ARC_W}" height="${ARC_H}">
     <path d="M0 ${ARC_W / 2} A${ARC_W / 2} ${ARC_W / 2} 0 0 1 ${ARC_W} ${ARC_W / 2} V${ARC_H} H0 Z" fill="#fff"/>
   </svg>`,
);

const photo = await sharp("public/images/dr-blancard-consultorio.jpg")
  .resize(ARC_W, ARC_H, { fit: "cover", position: "top" })
  .composite([{ input: arcMask, blend: "dest-in" }])
  .png()
  .toBuffer();

const text = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
     <style>
       .eyebrow { font: 500 17px Arial, sans-serif; letter-spacing: 5px; fill: #b39a74; }
       .name { font: 400 70px Georgia, serif; fill: #f5f1ec; letter-spacing: -1px; }
       .em { font: italic 400 70px Georgia, serif; fill: #e7d3b4; }
       .meta { font: 400 22px Arial, sans-serif; fill: rgba(245,241,236,0.7); }
     </style>
     <path d="M${ARC_X - 22} ${ARC_Y + ARC_W / 2 + 22} A${ARC_W / 2 + 22} ${ARC_W / 2 + 22} 0 0 1 ${ARC_X + ARC_W + 22} ${ARC_Y + ARC_W / 2 + 22}"
           fill="none" stroke="#b39a74" stroke-opacity="0.55" stroke-width="1.5"/>
     <g transform="translate(84 78) scale(1.25)">${markSvg("#f5f1ec", { weight: 2, accent: "#b39a74" })}</g>
     <line x1="90" y1="196" x2="140" y2="196" stroke="#b39a74" stroke-width="1.5"/>
     <text x="156" y="202" class="eyebrow">ORTODONTIA ESPECIALIZADA</text>
     <text x="88" y="300" class="name">Dr. Blancard</text>
     <text x="88" y="382" class="name">Torres Filho</text>
     <text x="88" y="470" class="em">Garanhuns, PE.</text>
     <path d="M92 492 Q228 512 364 492" fill="none" stroke="#b39a74" stroke-width="2.5" stroke-linecap="round"/>
     <text x="90" y="560" class="meta">Especialista e Mestre em Ortodontia · CRO-PE 7432</text>
   </svg>`,
);

await sharp({ create: { width: W, height: H, channels: 3, background: "#1c1b19" } })
  .composite([
    { input: photo, left: ARC_X, top: ARC_Y },
    { input: text, left: 0, top: 0 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("app/opengraph-image.jpg");

console.log("app/opengraph-image.jpg criado");
