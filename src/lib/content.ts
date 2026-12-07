export const siteConfig = {
  name: "Eletro Building",
  legalName: "Eletro Building Comércio e Serviços Ltda",
  tagline: "Engenharia Elétrica & Segurança",
  email: "contato@eletrobuilding.com.br",
  phone: "+55 (11) 1149914110",
  phoneHref: "https://wa.me/551149914110",
  whatsapp: "https://wa.me/551149914110",
  address: "Santo André - SP - Brasil",
};

export const nav = [
  { label: "Início", href: "/" },
  { label: "Serviços", href: "/servicos" },
  { label: "Sobre nós", href: "/sobre" },
  { label: "Artigos", href: "/artigos" },
  { label: "Contato", href: "/contato" },
];

// ---------------------------------------------------------------------------
// HOME (landing page focada em conversão)
// ---------------------------------------------------------------------------

export const hero = {
  eyebrow: "",
  primaryCta: { label: "Solicitar orçamento", href: "/contato" },
  secondaryCta: { label: "Ver serviços", href: "/servicos" },
};

export const aboutTeaser = {
  eyebrow: "Quem somos",
  title: "Uma empresa estruturada para disponibilidade e conservação",
  body: "A Eletro Building atua nos segmentos industrial, comercial e residencial, levando soluções para a disponibilidade e a conservação das instalações elétricas dos nossos clientes, sempre em conformidade com as normas técnicas e regulamentadoras vigentes.",
  cta: { label: "Conheça a Eletro Building", href: "/sobre" },
  facts: [
    {
      label: "3 Segmentos",
      title: "Industrial, comercial e residencial",
      body: "Estrutura técnica dimensionada para atender desde uma planta industrial até uma instalação residencial.",
    },
    {
      label: "Normas",
      title: "Sempre em Conformidade",
      body: "Projetos, Instalações e Laudos sempre alinhados às Normas Técnicas, Regulamentadoras vigentes, e exigências das concessionárias de energia.",
    },
    {
      label: "Intelbras",
      title: "Revenda Autorizada",
      body: "Fornecimento, Instalação e Manutenção de toda a linha de equipamentos disponíveis com garantia de fábrica.",
    },
  ],
  metric: {
    value: "360°",
    label: "ATENDIMENTO ELÉTRICO COMPLETO",
    description: "Do projeto à manutenção, sob um único time responsável.",
  },
};

export const ctaBanner = {
  eyebrow: "Pronto para começar?",
  title: "Fale conosco antes de contratar qualquer serviço em eletricidade",
  description:
    "Clique no botão ao lado, preencha seus dados e entraremos em contato o mais breve possível",
  cta: { label: "Solicitar orçamento", href: "/contato" },
};

// ---------------------------------------------------------------------------
// SERVIÇOS
// ---------------------------------------------------------------------------

export type Service = {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  intro: string;
  includes?: string[];
  idealFor?: string[];
  image: string;
  imageAlt: string;
  tabsTitle1?: string;
  tabsTitle2?: string;
  tabsTitle3?: string;
  tabs1?: object;
  tabs2?: object;
  tabs3?: object;
  videos?: string[];
};

export const services: Service[] = [
  {
    number: "01",
    slug: "eficiencia-energetica",
    image: "/images/1804.webp",
    imageAlt: "Medidor e painel de monitoramento de consumo de energia elétrica",
    title: "Eficiência Energética",
    shortDescription:
      "Auditoria de faturas, recuperação de valores cobrados indevidamente pelas concessionárias e migração para o Mercado Livre de Energia.",
            intro:
      "Sua empresa pode estar perdendo dinheiro com erros na conta de energia, mas tudo bem: nós resolvemos e recuperamos tudo, a custo zero. Os valores cobrados indevidamente são devolvidos em dobro, de forma administrativa, e ainda ajudamos você a economizar até 40% migrando para o Mercado Livre de Energia.",
    includes: [
      "Análise de faturas com inteligência artificial e business intelligence",
      "Identificação de erros de cobrança e infrações das concessionárias",
      "Recuperação administrativa de valores, com devolução em dobro (Resolução ANEEL)",
      "Estudo de viabilidade para migração ao Mercado Livre de Energia",
      "Acompanhamento de todo o processo de migração, sem custo ou compromisso inicial",
    ],
    idealFor: [
      "Empresas que suspeitam de cobranças indevidas nas contas de energia",
      "Consumidores de alta tensão (Grupo A) que querem migrar para o Mercado Livre de Energia",
      "Negócios que buscam reduzir custos com energia sem investimento inicial",
    ],
    tabs1: { 
      Title: "RECUPERAÇÃO DE VALORES",
      "RESOLVEMOS e RECUPERAMOS TUDO á CUSTO ZERO": 
      ["VOCÊ SABIA QUE PODEM EXISTIR IRREGULARIDADES NOS PROCESSOS  DE COBRANÇAS DE CONCESSIONÁRIAS DE ENERGIA, ACARRETANDO EM MUITOS ERROS NO VALOR PAGO PELA SUA EMPRESA?", "VOCÊ SABIA QUE TAMBÉM PODEM EXISTIR TRANSGRESSÕES COMETIDAS PELAS CONCESSIONÁRIAS DE ENERGIAQUE TEM QUE SER DEVOLVIDOS EM DOBRO, ALÉM DE ERROS NOS VALORES ACARRETANDO EM COBRANÇAS A MAISE INDEVIDAS PARA SUA EMPRESA?","ATUAMOS JUNTOS COM PARCEIROS FORTES NO SEGMENTO DE TECNOLOGIA, ESPECIALIZADOS EM REDUZIR GASTOS E INCREMENTAR RECEITAS A CUSTO ZERO.", "ATRAVÉS DO NOSSO ESTUDO, AS CONCESSIONÁRIAS TERÃO PROVAS CABAIS DAS INFRAÇÕES COMETIDASE DOS ERROS NA COBRANÇA, SENDO ENTÃO, OBRIGADAS A DEVOLVER EM DOBRO O INVESTIMENTO (Resolução ANEEL), ISSO DE FORMA ADMINISTRATIVA, NÃO HAVENDO NECESSIDADE DE JUDICIALIZAÇÃO"], 
      "ANALISAMOS E RECUPERAMOS CENTENAS DE POSSIBILIDADES": ["TODAS ANALISADAS POR PLATAFORMA DE INTELIGÊNCIA ARTIFICIAL E BUSINESS INTELLIGENCE, ALÉM DISSO, AO ANALISARMOS A SITUAÇÃO, A RECUPERAÇÃO É FEITA DE FORMA ADMINISTRATIVA E PACÍFICA."], 
      "DOCUMENTAÇÃO NECESSÁRIA": ["UMA CONTA DE ENERGIA ELÉTRICA E SENHA DE ACESSO","CONTRATO COM A AUTORIZAÇÃO PARA REPRESENTAR A EMPRESA NA CONCESSIONÁRIA"],
      "MÉDIA PARA RECUPERAÇÃO DE VALORES": ["VALORES: EQUIVALENTE A 6 MESES E 2 ANOS DE CONTAS DE ENERGIA","PRAZO PREVISTO: EM MÉDIA DE 6 MESES A 1 ANO"],
    },
    tabs2: { 
      Title: "MERCADO LIVRE DE ENERGIA",
      "Como funciona o Mercado Livre de Energia?": 
      ["TODO CONSUMIDOR CONECTADO EM ALTA TENSÃO (GRUPO A) PODE FAZER PARTE DESSE MERCADO", "O Mercado Livre de Energia é um ambiente de livre negociação de energia elétrica como preço,indexador, quantidade contratada, período de suprimento, condições de pagamento, entre outras, além disso, o consumidor contrata energia de fontes limpas e renováveis de quem ele quiser.","ECONOMIZE ATÉ 40 % NA SUA FATURA COM ESSA MODALIDADE"], 
      "QUER SER UM CONSUMIDOR DO MERCADO LIVRE DE ENERGIA?": ["Ajudamos você durante todo o processo de migração, de maneira simples e descomplicada.", "Envie sua fatura de energia e faremos estudo de viabilidade com nossa equipe especializada.", "E o melhor, sem custo ou compromisso algum para a sua empresa."], 
    },
    tabs3: { 
      Title: "ENERGIA SOLAR",
    "Como funciona a energia solar?": [
      "Os painéis fotovoltaicos captam a luz do sol e a transformam em corrente contínua (CC).",
      "O inversor converte essa corrente em corrente alternada (CA), a mesma usada nas instalações elétricas da empresa.",
      "A energia gerada abastece diretamente as cargas do local, reduzindo o quanto você compra da concessionária.",
      "É uma fonte limpa e renovável, com vida útil dos painéis superior a 25 anos e baixa necessidade de manutenção.",
    ],
    "Qual sistema é o ideal para a sua empresa?": [
      "On-grid: conectado à rede, sem baterias. É o mais comum e o de menor custo.",
      "Off-grid: independente da rede, com baterias. Para locais sem acesso à energia da concessionária.",
      "Híbrido: conectado à rede e com baterias. Une economia na fatura e segurança em caso de queda de energia.",
      "A escolha depende do local, do perfil de consumo e da necessidade de autonomia. Fazemos o estudo com base na sua fatura.",
    ],
    },
  },
  {
    number: "02",
    slug: "engenharia-eletrica",
    image: "/images/electricity.webp",
    imageAlt: "Torres de transmissão de energia elétrica contra o céu",
    title: "Engenharia Elétrica",
    shortDescription:
      "Projetos, laudos técnicos e execução de instalações de baixa e média tensão para indústria, comércio e residências.",
    intro:
      "Projetamos, Instalamos e Mantemos suas instalações elétricas, sempre em atendimento as Normas Técnicas e Regulamentadoras vigentes.",
    includes: [
      "Projeto elétrico de baixa, média e alta tensão",
      "Instalação e Manutenção",
      "Adequação NR10",
      "Testes e Comissionamento",
      "Laudo de Instalações Elétricas",
      "Laudo de SPDA (Para Raio)",
      
    ],
    idealFor: [
      "Indústrias que precisam ampliar ou regularizar a suas instalações",
      "Comércios em fase de reforma ou abertura de nova unidade",
      "Residências que precisam de serviço e/ou projeto elétrico",
    ],
  },
  {
    number: "03",
    slug: "seguranca-do-trabalho",
    image: "/images/1124.webp",
    imageAlt: "Transformador de alta tensão em subestação de energia",
    title: "Segurança do Trabalho",
    shortDescription:
      "Laudos NR-10, adequação de instalações e procedimentos para eliminar riscos elétricos nas rotinas de operação.",
    intro:
      "Acidentes elétricos não avisam antes de acontecer. Analisamos suas instalações e procedimentos, apontando não conformidades, planejamos ações corretivas necessárias para proteger as pessoas em atendimento a NR10.",
    includes: [
      "Laudo de Conformidade NR10",
      "Implantação de Prontuário de instalações elétricas (PIE)",
      "Implantação de PCEP - Programa de Controle de Energias Perigosas",
      "Implantação de DDS - Diálogo Diário de Segurança",
      "Treinamento NR10, Básico e Reciclagem",
    ],
    idealFor: [
      "Empresas que desejam implantar e/ou melhorar sua gestão em Segurança do Trabalho",
      "Profissionais que prestam serviço em eletricidade",
      "Profissionais que atuam em proximidades energizadas como, zeladores, pedreiros, pintores, etc",
      ],
  },
  {
    number: "04",
    slug: "energia-solar",
    image: "/images/solar-panels.webp",
    imageAlt: "Painéis solares instalados em cobertura, com skyline urbano ao fundo",
    title: "Energia Solar",
    shortDescription:
      "Dimensionamento, instalação e homologação de sistemas fotovoltaicos on-grid para redução da conta de energia.",
    intro:
      'Projetamos seu Sistema de Geração Energia Solar conforme sua necessidade, nossa garantia de funcionamento é de 30 anos, trazendo uma economia de até 95 % na sua conta de energia, nossa modalidade de implantação é "Turn Key", ou seja, o cliente não se preocupa com o processo, pois, projetamos, homologamos, entregamos os equipamentos, instalamos e fazemos manutenção',
    includes: [
      "Projeto",
      "Homologação",
      "Entregamos os equipamentos direto da fábrica pra voce",
      "Instalação e Manutenção",
          ],
    idealFor: [
      "Indústrias e comércios com alto consumo de energia",
      "Condomínios que buscam redução de custo em áreas comuns",
      "Residências que querem praticamente zerar sua conta de energia",
    ],
    tabs1: {
      Title: "SISTEMA ON-GRID",
      "Como funciona o sistema on-grid?": [
        "O sistema é composto por painéis fotovoltaicos e inversor conectado à rede da concessionária. Esse sistema Não utiliza baterias.",
        "Durante o dia, a energia gerada abastece o consumidor em tempo real.",
        "Quando a geração é maior que o consumo, o excedente é injetado na rede e vira créditos de energia, pelo sistema de compensação.",
        "À noite ou em dias de baixa geração, o consumidor complementa sua necessidade com a rede da concessionária.",
        "Na média, os créditos acumulados serão maiores do que o consumo.",
      ],
      "Vantagens e limitações": [
        "Menor custo de instalação e manutenção entre os três modelos, e o de retorno mais rápido.",
        "Reduz de forma significativa a fatura, até 95 %",
        "Por segurança, o inversor desliga em caso de queda de energia da rede. Sem rede, não há geração.",
      ],
      "Indicado para": [
        "Consumidores com fornecimento de energia estável da concessionária.",
        "Quem quer reduzir a conta de energia com o menor investimento inicial.",
      ],
    },
    tabs2: {
      Title: "SISTEMA OFF-GRID",
      "Como funciona o sistema off-grid?": [
        "O sistema é composto por painéis, controlador de carga, banco de baterias e inversor. Não tem ligação com a rede da concessionária.",
        "A energia gerada durante o dia abastece as cargas e o excedente é armazenado nas baterias.",
        "À noite ou em dias nublados, as baterias fornecem a energia para a operação.",
      ],
      "Vantagens e limitações": [
        "Autonomia total, sem depender da concessionária nem pagar tarifa de energia.",
        "Exige dimensionamento preciso, se o consumo passar do que o sistema armazenou, faltará energia.",
        "O custo é maior devido as baterias, que têm vida útil menor, e precisam ser repostas bem antes dos demais equipamentos.",
      ],
      "Indicado para": [
        "Propriedades rurais, fazendas, sítios, etc, e locais remotos sem acesso à rede elétrica.",
        "Operações onde levar a rede até o local, custa mais do que instalar um sistema próprio.",
      ],
    },
    tabs3: {
      Title: "SISTEMA HÍBRIDO",
      "Como funciona o sistema híbrido?": [
        "O sistema combina painéis, inversor híbrido e baterias, conectado à rede da concessionária.",
        "A energia solar abastece o consumidor em primeiro lugar, o excedente carrega as baterias e, com elas cheias, pode ser injetado na rede.",
        "Se a rede cair, as baterias assumem automaticamente as cargas prioritárias, mantendo a operação funcionando.",
        "Também permite usar a energia armazenada nos horários de tarifa mais cara, reduzindo o custo da fatura.",
        "O sistema é totalmente configurável, podendo inclusive conectar moto gerador, e escolher a energia que abastecerá o consumidor em emergência.",
      ],
      "Vantagens e limitações": [
        "Une economia na fatura e segurança de fornecimento, com a flexibilidade de usar a rede quando necessário.",
        "Tem custo inicial maior que o on-grid, por causa do inversor híbrido e das baterias.",
        "As baterias exigem espaço adequado e reposição ao fim da vida útil.",
        "Com a evolução das baterias, esse sistema ficará cada dia mais viável.",
      ],
      "Indicado para": [
        "Indústrias, hospitais, clínicas, data centers, comércios, condomínios, residencias, etc, que não podem ou não querem ficar sem energia.",
        "Consumidores em regiões com quedas frequentes de energia ou com tarifas de ponta elevadas.",
        "Substituição / redundância dos sistemas de emergência atuais, como no breaks e moto geradores",
      ],
    },
    videos: [
      "//www.youtube-nocookie.com/embed/WP8Fxj1SNDQ?si=qAtvcIeIhsLCzob2",
      "https://www.youtube.com/embed/TQnsCfIvfbw?si=2hsZOCm5p2PtqzP0"
    ]
  },
  {
    number: "05",
    slug: "seguranca-eletronica",
    image: "/images/3772.webp",
    imageAlt: "Câmeras de CFTV e equipamentos de segurança eletrônica sobre planta baixa",
    title: "Segurança Eletrônica",
    shortDescription:
      "CFTV, alarmes, controle de acesso e automação predial, com revenda autorizada Intelbras.",
    intro:
      "Como revenda autorizada Intelbras, fornecemos e instalamos sistemas completos de segurança eletrônica, como câmeras, alarmes, controle de acesso e automação, com equipamentos originais fornecidos e garantidos diretamente da fábrica.",
    includes: [
      "Projeto e instalação de CFTV (câmeras IP e analógicas)",
      "Alarmes com monitoramento e sensores perimetrais",
      "Controle de acesso (biometria, cartão e facial)",
      "Automação de portões, iluminação e ambientes",
      "Equipamentos Intelbras originais com garantia de fábrica",
    ],
    idealFor: [
      "Indústrias e comércios que precisam de monitoramento contínuo",
      "Condomínios residenciais e comerciais",
      "Residências que buscam controle de acesso e alarme integrados",
    ],
  },
  {
    number: "06",
    slug: "Contrato de Manutenção",
    image: "/images/1929.webp",
    imageAlt: "Transformador de alta tensão em subestação de energia",
    title: "Contrato de Manutenção",
    shortDescription:
      "Planos de manutenção preventiva e corretiva para manter as instalações operando sem interrupções.",
    intro:
      "Uma instalação elétrica mesmo que bem projetada ainda precisa de manutenção para continuar segura. Elaboramos planos de manutenção preventiva e atendimento a chamados emergenciais com agilidade, reduzindo o risco de parada.",
    includes: [
      "Planos de manutenção preventiva periódica",
      "Atendimento corretivo emergencial",
      "Relatórios técnicos periódicos",
    
    ],
    idealFor: [
      "Indústrias com operação contínua e baixa tolerância a paradas",
      "Comércios que dependem de disponibilidade elétrica constante",
      "Condomínios e residencias que querem manter suas instalações sempre adequadas",    ],
  },
    // {
  //   question: "Quais tipos de projeto a Eletro Building atende?",
  //   answer:
  //     "Atendemos instalações elétricas industriais, comerciais e residenciais — de uma planta fabril a uma reforma residencial —, incluindo energia solar e segurança eletrônica.",
  // },
];

export const getServiceBySlug = (slug: string) =>
  services.find((service) => service.slug === slug);

// ---------------------------------------------------------------------------
// PROCESSO
// ---------------------------------------------------------------------------

export const process = [
  {
    step: "01",
    title: "Diagnóstico",
    description:
      "Vistoria técnica no local, levantamento de cargas e identificação de riscos e não conformidades existentes.",
  },
  {
    step: "02",
    title: "Projeto & Orçamento",
    description:
      "Elaboração do projeto elétrico, memorial descritivo e orçamento detalhado, aprovados antes de qualquer execução.",
  },
  {
    step: "03",
    title: "Execução",
    description:
      "Instalação em campo por equipe própria, com controle de qualidade e registro fotográfico em cada etapa do serviço.",
  },
  {
    step: "04",
    title: "Entrega & Manutenção",
    description:
      "Testes finais, emissão de laudos e ART, e definição de um plano de manutenção para manter a instalação segura.",
  },
];

// ---------------------------------------------------------------------------
// DIFERENCIAIS
// ---------------------------------------------------------------------------

export const benefits = [
  {
    number: "01",
    title: "Ponto único de responsabilidade",
    description:
      "Projeto, execução e manutenção sob o mesmo time técnico — sem repasse de responsabilidade entre terceiros.",
  },
  {
    number: "02",
    title: "Conformidade com as normas",
    description:
      "Trabalho orientado por NR-10, NR-35 e normas ABNT, com toda a documentação exigida para auditorias e fiscalizações.",
  },
  {
    number: "03",
    title: "Três segmentos, um só padrão técnico",
    description:
      "Indústria, comércio ou residência recebem o mesmo rigor de projeto, execução e documentação.",
  },
  {
    number: "04",
    title: "Revenda autorizada Intelbras",
    description:
      "Equipamentos originais, com garantia de fábrica, para segurança eletrônica, redes e automação.",
  },
  {
    number: "05",
    title: "Equipe própria",
    description:
      "Sem terceirização das etapas críticas: quem projeta acompanha a execução e responde pela entrega.",
  },
  {
    number: "06",
    title: "Documentação completa na entrega",
    description:
      "Laudos técnicos, ART e registros de manutenção entregues junto com a obra — sem cobranças posteriores.",
  },
];

// ---------------------------------------------------------------------------
// FAQ
// ---------------------------------------------------------------------------

export const faq = [
  {
    question: "Quais tipos de projeto a Eletro Building atende?",
    answer:
      "Atendemos instalações elétricas industriais, comerciais e residenciais — de uma planta fabril a uma reforma residencial —, incluindo energia solar e segurança eletrônica.",
  },
  {
    question: "A empresa emite laudos técnicos e ART?",
    answer:
      "Sim. Todo projeto é entregue com laudo técnico, Anotação de Responsabilidade Técnica (ART) e a documentação exigida pelas normas regulamentadoras aplicáveis.",
  },
  {
    question: "Vocês oferecem manutenção contínua depois da instalação?",
    answer:
      "Sim. Estruturamos planos de manutenção preventiva e corretiva para manter a disponibilidade da instalação ao longo do tempo, com relatórios periódicos.",
  },
  {
    question: "Como funciona a revenda autorizada Intelbras?",
    answer:
      "Como revenda autorizada, fornecemos e instalamos equipamentos originais Intelbras de segurança eletrônica e redes, com garantia de fábrica e suporte técnico.",
  },
  {
    question: "Como solicito um orçamento?",
    answer:
      "Envie os detalhes do seu projeto pelo formulário de contato ou WhatsApp. Nossa equipe retorna com uma análise técnica inicial e os próximos passos.",
  },
];

// ---------------------------------------------------------------------------
// SOBRE NÓS
// ---------------------------------------------------------------------------

export const aboutPage = {
  eyebrow: "Sobre a Eletro Building",
  title: "Engenharia elétrica com responsabilidade do início ao fim",
  intro:
    "A Eletro Building é uma empresa de engenharia elétrica que atua nos segmentos industrial, comercial e residencial, levando soluções para a disponibilidade e a conservação das instalações elétricas dos nossos clientes. Também identificamos oportunidades de melhoria em processos produtivos e administrativos, sempre em conformidade com as normas técnicas e regulamentadoras vigentes.",
  mission: {
    title: "Missão",
    body: "Garantir que instalações elétricas, sistemas de segurança e energia solar operem com disponibilidade, segurança e conformidade normativa, em qualquer segmento atendido.",
  },
  vision: {
    title: "Visão",
    body: "Ser reconhecida como referência técnica em engenharia elétrica nos segmentos industrial, comercial e residencial, pela qualidade da execução e pela responsabilidade em cada entrega.",
  },
  values: {
    title: "Valores",
    items: [
      "Responsabilidade técnica em cada projeto",
      "Conformidade com normas e regulamentações",
      "Transparência com o cliente do orçamento à entrega",
      "Equipe própria e capacitada",
    ],
  },
  segments: [
    {
      title: "Industrial",
      body: "Instalações elétricas, manutenção e segurança do trabalho para plantas industriais que não podem conviver com parada não planejada.",
    },
    {
      title: "Comercial",
      body: "Projetos elétricos, segurança eletrônica e energia solar para lojas, escritórios e empreendimentos comerciais.",
    },
    {
      title: "Residencial",
      body: "Projeto elétrico, automação e segurança eletrônica para quem busca uma instalação residencial segura e bem documentada.",
    },
  ],
};

export const director = {
  eyebrow: "Direção Técnica",
  name: "[Nome do Diretor Técnico]",
  role: "Diretor Técnico — Engenheiro Eletricista",
  bio: [
    "À frente da direção técnica da Eletro Building está um engenheiro eletricista responsável por todos os projetos executados pela empresa, com registro ativo junto ao CREA.",
    "Sua atuação acompanha o projeto do início ao fim: da vistoria inicial e do dimensionamento de cargas até a emissão do laudo final e da ART de cada obra entregue.",
    "É essa presença técnica constante — e não apenas comercial — que sustenta o padrão de conformidade normativa (NR-10, NR-35 e ABNT) aplicado a todos os segmentos atendidos pela empresa: industrial, comercial e residencial.",
  ],
  note: "Campo de nome reservado para preenchimento pelo cliente — inclua o nome completo, registro no CREA e uma foto profissional do diretor responsável.",
};

// ---------------------------------------------------------------------------
// ARTIGOS
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// CONTATO
// ---------------------------------------------------------------------------

export const contactPage = {
  eyebrow: "Fale com a Eletro Building",
  title: "Tem um projeto? Vamos falar sobre",
  description:
    "Preencha o formulário com os dados do seu projeto. Nossa equipe analisa os requisitos e retorna com uma resposta técnica qualificada, sem compromisso.",
};

export const footerNav = {
  services: services.map((s) => ({ title: s.title, slug: s.slug })),
};
