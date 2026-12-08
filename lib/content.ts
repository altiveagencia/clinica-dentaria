/**
 * Conteúdo editorial.
 * Factos, diferenciais, tratamentos, depoimentos e casos vêm do site oficial
 * https://drblancard.com.br/. Descrições técnicas são informação ortodôntica geral.
 */

/** Diferenciais publicados no site oficial. */
export const differentials = [
  {
    title: "Exames na própria clínica",
    text: "Tomografia e escaneamento intraoral no mesmo local. Mais conforto, precisão e sem necessidade de deslocamento.",
  },
  {
    title: "Planejamento digital completo",
    text: "Análise funcional da mordida e planejamento individualizado para cada caso.",
  },
  {
    title: "Tecnologia Airflow & Chairside",
    text: "Limpeza dental de alto desempenho com tecnologia suíça e coroas de porcelana instaladas no mesmo dia.",
  },
  {
    title: "Registro fotográfico profissional",
    text: "Acompanhamento da evolução do tratamento com fotografias clínicas de alta definição.",
  },
  {
    title: "Consultas sem pressa",
    text: "Atendimento focado em ouvir você, com diagnóstico detalhado e explicação clara das opções de tratamento.",
  },
] as const;

/**
 * Tecnologia e conforto (secção 04). Temas: publicações do Instagram da clínica
 * (@blancardtorresortodontia); fotos fornecidas pelo cliente em 05/12/2026.
 * Descrições = funcionamento geral de cada tecnologia — validar com o Dr. Blancard.
 */
export const technologies = [
  {
    id: "airflow",
    label: "Prevenção",
    title: "Limpeza com AirFlow",
    lead: "Tecnologia suíça de profilaxia que remove a placa bacteriana e as manchas com um jato de ar, água e pó ultrafino.",
    points: [
      "Mais suave para gengivas e esmalte do que a raspagem tradicional",
      "Chega aos cantos difíceis ao redor de brackets e encaixes",
      "Essencial durante o tratamento ortodôntico, quando a placa se acumula com mais facilidade",
    ],
    image: "/images/tecnologia/airflow.jpg",
    alt: "Equipamento EMS AirFlow Prophylaxis Master no consultório, ao lado da cadeira odontológica.",
  },
  {
    id: "coroas",
    label: "Reabilitação",
    title: "Coroas de porcelana no mesmo dia",
    lead: "Escaneamento digital, desenho por computador e confecção da coroa no próprio consultório — instalada na mesma consulta.",
    points: [
      "Sem moldagem com massa e sem coroa provisória",
      "Porcelana com cor e brilho próximos do dente natural",
      "Menos consultas: o tratamento é resolvido em um só dia",
    ],
    image: "/images/tecnologia/coroas.jpg",
    alt: "Coroa de porcelana pronta, com o desenho digital na tela e a fresadora ao fundo.",
  },
  {
    id: "anestesia",
    label: "Conforto",
    title: "Anestesia automatizada",
    lead: "O anestésico é aplicado por um sistema computadorizado, com fluxo lento e constante — o que torna a anestesia praticamente indolor.",
    points: [
      "Fim da pressão brusca da seringa tradicional",
      "Ideal para quem tem medo de dentista",
      "Mais tranquilidade para adultos e crianças",
    ],
    image: "/images/tecnologia/anestesia.jpg",
    alt: "Aplicador de anestesia computadorizado, com tela digital, nas mãos do profissional junto ao paciente.",
  },
  {
    id: "angel",
    label: "Alinhadores",
    title: "Angel Aligner",
    lead: "O consultório trabalha com os alinhadores Angel Aligner: placas transparentes produzidas a partir do planejamento digital do seu sorriso.",
    points: [
      "Praticamente invisíveis no dia a dia",
      "Removíveis para comer e higienizar",
      "Cada etapa do movimento é planejada antes de começar",
    ],
    image: "/images/tecnologia/angel-aligner.jpg",
    alt: "Par de alinhadores transparentes no estojo com espelho.",
  },
] as const;

export type ApplianceKind ="metal" | "ceramic" | "aligner" | "kids" | "retainer";

/**
 * Tratamentos (mostruário interativo + páginas /tratamentos/[slug]).
 * `how`, `forWhom` e `care` são informação ortodôntica GERAL — validar com o Dr. Blancard.
 */
export const treatments = [
  {
    id: "metal" as ApplianceKind,
    slug: "aparelho-fixo-metalico",
    how: [["Colagem dos braquetes","Pequenos suportes metálicos são colados na face dos dentes, sem desgaste."],["Fio ortodôntico","O fio liga os braquetes e aplica forças leves e contínuas que conduzem cada dente à posição planejada."],["Ajustes periódicos","Nas consultas de manutenção, o fio é ajustado ou trocado conforme a fase do tratamento."]] as [string, string][],
    forWhom: ["Desalinhamentos leves a severos","Correções de mordida (cruzada, aberta ou profunda)","Casos que exigem controle preciso de cada dente"],
    care: ["Escovar com cuidado após as refeições, com escova interdental","Evitar alimentos muito duros ou pegajosos","Comparecer às consultas de manutenção"],
    name: "Aparelho fixo metálico",
    short: "Precisão e versatilidade",
    text: "Braquetes metálicos colados aos dentes e ligados por um fio que conduz o movimento com precisão. É a técnica mais versátil, indicada para a maioria das correções.",
    facts: [
      ["Tipo", "Fixo"],
      ["Visibilidade", "Visível"],
      ["Indicação", "Casos simples a complexos"],
    ],
  },
  {
    id: "ceramic" as ApplianceKind,
    slug: "aparelho-estetico",
    how: [["Braquetes discretos","Braquetes de cerâmica ou safira, em tom próximo ao dos dentes, são colados na face dos dentes."],["O mesmo controle","Funciona como o aparelho fixo: o fio conduz o movimento com precisão."],["Ajustes periódicos","Consultas regulares para ajustar o fio e acompanhar a evolução."]] as [string, string][],
    forWhom: ["Quem quer um aparelho fixo mais discreto","Adolescentes e adultos com rotina profissional ou social exigente","Correções que pedem aparelho fixo"],
    care: ["Escovar com cuidado após as refeições, com escova interdental","Moderar café, chá e vinho tinto, que podem manchar as ligaduras elásticas","Comparecer às consultas de manutenção"],
    name: "Aparelho estético",
    short: "Discreto no dia a dia",
    text: "O mesmo princípio do aparelho fixo, com braquetes de cerâmica ou safira em tom próximo ao dos dentes — a correção acontece de forma muito mais discreta.",
    facts: [
      ["Tipo", "Fixo"],
      ["Visibilidade", "Discreto"],
      ["Indicação", "Adolescentes e adultos"],
    ],
  },
  {
    id: "aligner" as ApplianceKind,
    slug: "alinhadores-transparentes",
    how: [["Escaneamento digital","O sorriso é digitalizado com o escâner intraoral da clínica — sem moldagens de massa."],["Sequência de placas Angel Aligner","Cada alinhador move os dentes um pouco; as placas são trocadas periodicamente, seguindo o planejamento."],["Acompanhamento","Consultas periódicas para verificar a evolução e ajustar o plano quando necessário."]] as [string, string][],
    forWhom: ["Adolescentes e adultos com disciplina de uso","Desalinhamentos e espaçamentos, conforme avaliação","Quem valoriza discrição e poder remover o aparelho"],
    care: ["Usar durante a maior parte do dia (normalmente 20 a 22 horas), conforme orientação","Retirar para comer e para beber algo que não seja água","Escovar os dentes e higienizar as placas antes de as recolocar"],
    name: "Alinhadores transparentes",
    short: "Praticamente invisíveis",
    text: "Placas transparentes Angel Aligner, feitas sob medida a partir do planejamento digital e trocadas periodicamente. Removíveis para comer e higienizar.",
    facts: [
      ["Tipo", "Removível"],
      ["Sistema", "Angel Aligner"],
      ["Visibilidade", "Quase invisível"],
      ["Indicação", "Conforme avaliação"],
    ],
  },
  {
    id: "kids" as ApplianceKind,
    slug: "ortodontia-infantil",
    how: [["Primeira avaliação","Por volta dos 7 anos, para acompanhar a dentição mista e o crescimento."],["Acompanhamento","Consultas periódicas para identificar cedo alterações de mordida e de posição dos dentes."],["Intervenção quando indicada","Aparelhos móveis ou fixos orientam o crescimento e podem simplificar tratamentos futuros."]] as [string, string][],
    forWhom: ["Crianças a partir dos 7 anos","Mordida cruzada, apinhamento ou perda precoce de dentes de leite","Hábitos prolongados como chupar o dedo ou a chupeta"],
    care: ["Usar o aparelho móvel como orientado — só funciona quando está na boca","Higiene diária dos dentes e do aparelho","Manter as consultas de acompanhamento"],
    name: "Ortodontia infantil",
    short: "Cuidar do crescimento",
    text: "Acompanhamento da dentição em desenvolvimento para identificar cedo alterações de mordida e orientar o crescimento, simplificando tratamentos futuros.",
    facts: [
      ["Tipo", "Fixo ou móvel"],
      ["Idade", "Avaliação a partir dos 7 anos"],
      ["Foco", "Prevenção e orientação"],
    ],
  },
  {
    id: "retainer" as ApplianceKind,
    slug: "contencao",
    how: [["Contenção fixa","Um fio fino colado por dentro dos dentes da frente, discreto e permanente enquanto indicado."],["Contenção removível","Uma placa transparente ou com fio, usada sobretudo à noite, conforme orientação."],["Controles periódicos","Consultas para verificar a estabilidade do resultado e o estado da contenção."]] as [string, string][],
    forWhom: ["Todos os pacientes que terminam o tratamento ortodôntico","Quem quer preservar o resultado a longo prazo"],
    care: ["Usar a contenção removível conforme orientado","Passar fio dental com passa-fio junto à contenção fixa","Avisar a clínica se a contenção soltar ou quebrar"],
    name: "Contenção",
    short: "Manter o resultado",
    text: "Depois do tratamento, os dentes tendem a voltar à posição anterior. A contenção — fixa ou removível — estabiliza o sorriso e preserva o resultado conquistado.",
    facts: [
      ["Tipo", "Fixa ou removível"],
      ["Quando", "Após o tratamento"],
      ["Função", "Estabilizar"],
    ],
  },
];

/** Outras frentes listadas no site oficial. */
export const alsoTreat = [
  "Correção funcional da mordida",
  "Dentes tortos e desalinhados",
  "Prevenção de desgaste por má oclusão",
  "Planejamento digital do tratamento",
];

export const steps = [
  {
    title: "Consulta avaliativa",
    text: "Uma conversa sem pressa sobre o que incomoda você e exame clínico detalhado. Quando indicado, tomografia e escaneamento intraoral são feitos na própria clínica.",
  },
  {
    title: "Planejamento digital",
    text: "Análise funcional da mordida e um plano individualizado. Você conhece as opções, o que esperar de cada fase e decide com clareza.",
  },
  {
    title: "Tratamento",
    text: "Instalação do aparelho ou entrega dos alinhadores, com consultas periódicas e registro fotográfico para acompanhar cada evolução.",
  },
  {
    title: "Contenção",
    text: "Com os dentes na posição planejada, a contenção estabiliza o sorriso para que o resultado se mantenha ao longo do tempo.",
  },
] as const;

/** Casos publicados no site oficial (antes e depois). */
/** Casos reais do site oficial. Fotos tratadas por scripts/prepare-cases.mjs (public/images/casos/ed). */
export const cases = [1, 2, 3, 4, 5, 6, 7] as const;

/** Depoimentos publicados no site oficial, transcritos sem alterações de conteúdo. */
export const testimonials = [
  {
    name: "Vitória Lima",
    text: "Excelente profissional, diferenciado e sem dúvidas o melhor. Além de um ótimo atendimento, dedicação e compromisso oferece o melhor tratamento possível. Um profissional de extrema confiança, o que torna fácil confiar em seu trabalho sem medo. Toda sua equipe é maravilhosa. Recomendo sem sombra de dúvidas!",
  },
  {
    name: "Carolyne Chagas",
    text: "Dr Blancard é aquele profissional que é perceptível o quanto ama o que faz! Nasceu pra isso! Entrega um excelente resultado, tem um ótimo atendimento e investe em equipamentos de ponta. Estou muito feliz com o resultado que tive e recomendo muito seu trabalho.",
  },
  {
    name: "Maíra Fernanda",
    text: "O melhor ortodontista de Garanhuns! Confio de olhos fechados. Equipamentos com tecnologia de ponta e tratamentos realizados com agilidade. Zero críticas!",
  },
  {
    name: "Fernando Lins",
    text: "Está sendo excelente, desde o primeiro contato percebi a dedicação de todos que fazem o consultório até o Dr. Blancard. Tanto nos tratamentos periódicos quanto nos contínuos estamos bem satisfeitos, eu e minha família. Destaco a agilidade nas marcações e as excelentes instalações com equipamentos modernos e eficientes.",
  },
  {
    name: "Rusicleide Vasconcelos",
    text: "O meu tratamento eu considero maravilhoso, superou todas as expectativas. Já tinha passado por outros profissionais e não foi uma boa experiência. Por indicação de uma amiga fui fazer um orçamento com Dr. Blancard e já fechei com ele de imediato — só alegria e sorrisos. Super indico a quem estiver procurando um tratamento eficaz e de boa qualidade.",
  },
  {
    name: "Julyanna Camelo",
    text: "O atendimento foi impecável! Senti muita confiança no profissional e fiquei muito satisfeita com o resultado do procedimento!",
  },
  {
    name: "Maria Fabiana",
    text: "Não imaginava ser atendida tão bem como foi. Recomendo ele sempre, um ótimo profissional, está de parabéns!",
  },
  {
    name: "PIMENTEL BMPE",
    text: "Fiquei realmente impressionado com a expertise do Dr. Blancard. O seu conhecimento e profissionalismo são notáveis. Recomendo fortemente os seus serviços a todos. É gratificante encontrar alguém tão dedicado e competente. Parabéns pelo excelente trabalho!",
  },
  {
    name: "Lojas Kollinas Garanhuns",
    text: "Viemos do Paraguai para fazermos o tratamento do nosso filho com o Dr., e a experiência que ele teve ficou marcada. Quando se trata de criança ir ao dentista o medo bate forte, e com o Dr. foi tudo ao contrário — nosso filho ficou maravilhado! Obrigada por cuidar tão bem dele.",
  },
] as const;

export const faqs = [
  {
    q: "Os exames são feitos na própria clínica?",
    a: "Sim. A clínica conta com tomografia e escaneamento intraoral, o que evita deslocamentos para outros locais e agiliza o diagnóstico.",
  },
  {
    q: "Existe idade certa para usar aparelho?",
    a: "Não existe idade limite: adultos também fazem tratamento, com frequência e bons resultados. Nas crianças, a Associação Americana de Ortodontistas recomenda uma primeira avaliação por volta dos 7 anos, para acompanhar o crescimento.",
  },
  {
    q: "Aparelho fixo ou alinhador transparente: qual é melhor?",
    a: "Não há uma opção melhor para todos. Cada técnica tem indicações próprias, e a escolha considera o diagnóstico, a rotina e as preferências de cada paciente. A decisão é tomada em conjunto, na consulta avaliativa.",
  },
  {
    q: "Quanto tempo dura um tratamento ortodôntico?",
    a: "Depende de cada caso — da complexidade da correção, do tipo de aparelho e da colaboração do paciente. A estimativa é apresentada no planejamento, depois da avaliação.",
  },
  {
    q: "Atendem pacientes de outras cidades?",
    a: "Sim. A clínica fica em Garanhuns e recebe pacientes de toda a região do Agreste Meridional (raio de até 100 km).",
  },
  {
    q: "Como agendar uma avaliação?",
    a: "Pelo formulário desta página ou diretamente pelo WhatsApp. O atendimento é de segunda a sexta, das 08h às 18h, com hora marcada.",
  },
] as const;

export type Treatment = (typeof treatments)[number];
export const treatmentBySlug = (slug: string) => treatments.find((t) => t.slug === slug);
