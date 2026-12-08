# Blancard Torres Filho — Ortodontia

Site one-page em Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · GSAP 3 (+ ScrollTrigger).

## Ver localmente

```bash
npm install
npm run dev        # http://localhost:3000
# ou versão de produção:
npm run build
npm start
```

## Dados da clínica

Todos os dados estão centralizados em **`lib/site.ts`** (fonte: site oficial drblancard.com.br).
Conteúdos (diferenciais, tratamentos, etapas, casos, depoimentos, FAQ) em **`lib/content.ts`**.

### A confirmar com o cliente

- **Telefone vs. WhatsApp** — o site oficial publica dois números diferentes
  (`phone`: 98157-7767 e `whatsapp`: 98858-2294). Confirmar qual atende cada canal.
- **Logótipo** — **proposta** de monograma "BT" (arco + iniciais; a barra do T é um fio com três brackets),
  apresentada em `/marca` (sem indexação) com versões horizontal e vertical, ícones e downloads SVG.
  Um só componente (`components/ArcMark.tsx`, geometria repetida em `scripts/brand-mark.mjs`): se o Dr. tiver
  logótipo oficial, troca-se ali e corre-se `node scripts/make-brand.mjs && node scripts/make-og.mjs`.
- **Fotografia** — fotos novas do consultório (iPhone, ~1512×2016) em `assets/originais/`: topo = jaleco claro,
  Sobre = jaleco marinho, Clínica = planejamento Angel / atendimento com scanner / sala com tela no teto.
  As imagens anteriores ficam em `assets/originais/anteriores/`.
- **Textos de posicionamento** (hero, "Sobre", frases da transição) — validar o tom.
- **Páginas de tratamento** (`lib/content.ts` → `how`, `forWhom`, `care`) — informação geral de ortodontia
  escrita para o site; o Dr. deve rever e ajustar à sua prática.
- **Tecnologia e conforto** (`lib/content.ts` → `technologies`) — AirFlow, coroas no mesmo dia, anestesia
  automatizada e Angel Aligner (indicados pelo cliente a partir do Instagram). Fotos fornecidas pelo cliente,
  recortadas em 4:5 por `node scripts/prepare-tecnologia.mjs <pasta>`. A secção "Processo" foi
  retirada a pedido do cliente (`components/Process.tsx` fica no projeto, sem uso).
- **Diagnóstico guiado** (`components/Diagnosis.tsx` → `suggest()`) — regras de sugestão conservadoras;
  validar com o Dr. O resultado nunca substitui a avaliação e diz isso explicitamente.

## Publicação

1. Definir as variáveis de ambiente no alojamento:
   ```
   NEXT_PUBLIC_SITE_URL=https://dominio-final.com.br
   NEXT_PUBLIC_INDEXAR=1
   ```
   Sem `NEXT_PUBLIC_INDEXAR=1` o site fica com `noindex` e o `robots.txt` bloqueia tudo (de propósito).
2. `app/sitemap.ts`, `app/robots.ts` e a imagem Open Graph (`app/opengraph-image.jpg`) já usam o domínio acima.

## Scripts de imagem

- `node scripts/prepare-cases.mjs` — gera `public/images/casos/ed/` a partir das fotos originais dos casos:
  mesmo enquadramento 3:2 e a **mesma** correção nas fotos de antes e depois (a comparação continua honesta).
  As imagens combinadas (casos 6 e 7) são separadas automaticamente.
- `node scripts/prepare-photos.mjs` — recorta e otimiza as 5 fotos a partir dos originais (depois correr `make-og.mjs`).
- `node scripts/make-brand.mjs` — favicon (`app/icon.svg`), ícone iOS (`app/apple-icon.png`) e `public/marca/*.svg`.
- `node scripts/make-og.mjs` — gera a imagem de partilha 1200×630 (com o monograma).

## Estrutura

```
app/            layout, página, estilos globais, 404, ícone, robots, sitemap, imagem OG
app/tratamentos/[slug]  uma página estática por tratamento (metadados, breadcrumb JSON-LD)
components/     Header, Hero, About, Clinic, Treatments (+ApplianceModel), Technology, Results (+BeforeAfter),
                Testimonials, Diagnosis, Faq, Contact(+Form), Footer, MobileCta, ArcWord (assinatura tipográfica),
                ArcDots (arco com pontos — menu e 404), ApplianceDemo (simulador), Pointer (cursor de desktop)
lib/site.ts     dados da clínica, domínio e indexação
lib/content.ts  diferenciais, tratamentos, etapas, casos, depoimentos, perguntas frequentes
lib/motion.ts   utilitários de movimento (reduced motion, deteção de aparelhos modestos)
scripts/        preparação de imagens (casos, Open Graph)
```

## Movimento e desempenho

- Hero: entrada em CSS — texto, arco e pontos (não espera pelo JS) + transição-assinatura com ScrollTrigger
  em todos os ecrãs. GSAP só por import dinâmico via `lib/gsap.ts` (`loadScrollTrigger`), que também evita o
  ciclo de animação vazio e permanente do ScrollTrigger fora do Firefox.
- Flutuantes da secção Tratamentos: só animam com a secção visível.
- Lighthouse local: este PC tem "reduzir movimento" ligado — medir com
  `--chrome-flags="--headless=new --force-prefers-no-reduced-motion"`, senão mede a página sem animações.
  (fundo passa a grafite, o arco abre-se, sobe a frase). Em aparelhos modestos corre sem suavização extra.
- Comparador antes/depois: posição numa variável CSS (`--p`), só `clip-path`/`transform`; teclado via `<input type="range">`.
- Entrada da primeira visita: o monograma desenha-se e uma cortina grafite sobe em arco (~1,5 s), só uma vez
  por navegador (`localStorage bt-intro`), nunca com "reduzir movimento" nem com #âncora. CSS puro, só
  `transform` na cortina (um `clip-path` de ecrã inteiro custava ~230 ms de bloqueio a CPU 4×).
- Transição entre páginas (`components/PageTransition.tsx`, em cada page.tsx): a página antiga recua sobre
  grafite e a nova abre-se num arco que sobe da base do ecrã; o cabeçalho fica parado e o título do
  tratamento mantém o morph (`ViewTransition` partilhado).
- Topo: o espaço da transição fica reservado desde o início (`::after` no wrapper) e o topo fica preso por
  `sticky` até o GSAP assumir — nada salta. Entradas com #âncora são concluídas pelo próprio site
  (`LazySections`), porque o scroll nativo suave por vezes parava antes do destino.
- Cursor de desktop (`Pointer`): só com rato e sem "reduzir movimento"; anel com atraso, etiqueta em
  `[data-cursor]`, atração magnética (máx. 8px) em `[data-magnetic]`. O ciclo só corre enquanto há movimento.
- `prefers-reduced-motion` respeitado em todas as animações.
