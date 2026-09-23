/**
 * Todo o texto da página, em português do Brasil. Componentes não guardam
 * texto fixo. A academia Atlas Fitness é fictícia (peça de portfólio): preços,
 * números e contatos são de demonstração. O e-mail usa o domínio reservado
 * .example e o telefone não disca — nada disso chega a uma pessoa real.
 */

export const brand = { name: "Atlas Fitness", top: "Atlas", bottom: "Fitness" };

/** Faixa do topo — mesmo formato dos outros sites do portfólio, sem citar a origem do layout. */
export const notice = {
  label: "Peça de portfólio",
  text: "A academia Atlas Fitness não existe — planos, preços, números e contatos são fictícios. Esta página é uma demonstração de trabalho.",
};

export const nav = {
  links: [
    { label: "Início", href: "#home" },
    { label: "Novidades", href: "#updates" },
    { label: "Sobre nós", href: "#about" },
  ],
  mobileLinks: [
    { label: "Início", href: "#home" },
    { label: "Sobre", href: "#about" },
    { label: "Serviços", href: "#services" },
  ],
  cta: { label: "Começar agora", href: "#contact" },
};

export const hero = {
  title: [
    [{ text: "Torne-se a versão" }],
    [{ text: "mais forte", accent: true }, { text: " de você" }],
  ],
  // duas linhas explícitas, como os dois <p> do original
  lead: [
    "Seja para perder gordura, ganhar massa, força ou confiança, nossos treinadores especialistas e",
    "programas personalizados ajudam você a conquistar resultados que duram.",
  ],
  primary: { label: "Comece sua transformação", href: "#pricing" },
  secondary: { label: "Comece sua transformação", href: "#services" },
};

export const stats = {
  title: ["Centenas", "confiam.", "Resultados", "comprovam."],
  lead: "Faça parte de uma comunidade que só cresce: alunos que transformaram o corpo, ganharam confiança e conquistaram resultados duradouros com a Atlas Fitness.",
  numbers: [
    { value: "5.000+", label: "Alunos" },
    { value: "300+", label: "Transformações" },
    { value: "4,9", label: "Avaliação" },
  ],
};

export type Feature = { title: string; body: string; icon: string };

export const features = {
  title: "Tudo o que você precisa para transformar seu corpo",
  lead: "Do treino personalizado à orientação nutricional, oferecemos o sistema completo para você alcançar resultados sustentáveis e se tornar a sua versão mais forte.",
  items: [
    {
      title: "Treino personalizado",
      body: "Treine individualmente com coaches certificados que montam planos sob medida para o seu objetivo e o seu nível de condicionamento.",
      icon: "personal",
    },
    {
      title: "Consultoria nutricional",
      body: "Receba orientação alimentar personalizada, planejamento calórico e estratégias de alimentação saudável que sustentam a sua transformação.",
      icon: "nutrition",
    },
    {
      title: "Evolução monitorada",
      body: "Acompanhe medidas corporais, ganhos de força, mudanças de peso e conquistas para manter a motivação e o foco.",
      icon: "progress",
    },
    {
      title: "Força e hipertrofia",
      body: "Ganhe massa magra, aumente a força e melhore o desempenho geral com programas estruturados de treino resistido.",
      icon: "strength",
    },
    {
      title: "Programas de emagrecimento",
      body: "Planos de treino e nutrição com base científica, focados em queimar gordura preservando músculo e energia.",
      icon: "fatloss",
    },
    {
      title: "Compromisso e suporte",
      body: "Mantenha a constância com check-ins regulares, orientação especializada e uma comunidade que não deixa você desanimar.",
      icon: "support",
    },
  ] satisfies Feature[],
};

export const trainer = {
  title: "Mais que um treinador. Um parceiro na sua transformação.",
  lead: "Nossos coaches certificados criam planos de treino personalizados, acompanham a sua evolução e dão suporte contínuo para manter você motivado, constante e focado em resultados duradouros.",
  coaching: {
    title: "PERSONAL TRAINER 1:1",
    points: ["Tudo do plano Pro +", "Login único (SSO)", "Gerente de conta dedicado"],
  },
  highlight: {
    title: "500+ transformações",
    rating: "Nota 4,9 dos alunos",
    tags: ["Planos personalizados", "Progresso acompanhado", "Orientação profissional", "Foco nos objetivos"],
  },
};

export type Plan = {
  name: string;
  price: string;
  icon: string;
  features: string[];
  featured?: boolean;
  /** o 1º item é "Tudo do plano anterior" e vem em branco */
  inherits?: boolean;
};

export const pricing = {
  title: "Escolha o plano ideal para os seus objetivos",
  lead: "Esteja você começando agora ou buscando o próximo nível, temos um plano pensado para você conquistar resultados duradouros com orientação e suporte de especialistas.",
  badge: "Nossa recomendação",
  perUser: "Por aluno",
  cta: "Comece sua transformação",
  // curta o bastante para caber numa linha no card Pro (307px), como no original
  note: "Renova automaticamente. Sem fidelidade.",
  plans: [
    {
      name: "Transformação Inicial",
      price: "R$ 149/mês",
      icon: "/img/plan-starter.png",
      features: ["Acesso completo à academia", "Plano de treino personalizado", "Avaliação física", "Suporte da comunidade"],
    },
    {
      name: "Transformação Pro",
      price: "R$ 299/mês",
      icon: "/img/plan-pro.png",
      featured: true,
      inherits: true,
      features: [
        "Tudo do plano Inicial",
        "Plano nutricional personalizado",
        "Check-ins semanais com o coach",
        "Análise de composição corporal",
        "Suporte prioritário",
        "Treino guiado por metas",
      ],
    },
    {
      name: "Performance Elite",
      price: "R$ 499/mês",
      icon: "/img/plan-elite.png",
      inherits: true,
      features: [
        "Tudo do plano Pro",
        "Coach pessoal dedicado",
        "Sessões de treino individuais",
        "Estratégia alimentar sob medida",
        "Monitoramento avançado de desempenho",
      ],
    },
  ] satisfies Plan[],
};

export const results = {
  title: "Centenas confiam. Resultados comprovam.",
  lead: stats.lead,
  card: features.items[0],
};

export const newsletter = {
  tags: ["Inscreva-se", "Newsletter"],
  title: { before: "Receba as últimas ", accent: "novidades", after: ", ofertas especiais e convites para eventos exclusivos!" },
  placeholder: "Digite seu e-mail...",
  submit: "Inscrever-se",
  thanks: "Pronto! Você está na lista.",
};

export const marquee = [
  "TORNE-SE A VERSÃO MAIS FORTE DE VOCÊ",
  "SEM DESCULPAS, SÓ RESULTADOS",
  "COMECE SUA TRANSFORMAÇÃO HOJE",
];

export const footer = {
  blurb:
    "Treino personalizado, programas comprovados e uma comunidade que mantém você no foco — tudo o que você precisa para transformar seu corpo, feito pela Atlas Fitness.",
  cta: { label: "Comece sua transformação →", href: "#pricing" },
  navigate: {
    title: "Navegue",
    links: [
      { label: "Início", href: "#home" },
      { label: "Serviços", href: "#services" },
      { label: "Planos", href: "#pricing" },
      { label: "Sobre nós", href: "#about" },
    ],
  },
  contact: {
    title: "Fale conosco",
    links: [
      { label: "contato@atlasfitness.example", href: "mailto:contato@atlasfitness.example" },
      { label: "(11) 99999-9999", href: "#contact" },
      { label: "São Paulo, SP", href: "#contact" },
    ],
  },
  socials: [
    { label: "IG", name: "Instagram", href: "https://instagram.com" },
    { label: "FB", name: "Facebook", href: "https://facebook.com" },
    { label: "X", name: "X", href: "https://x.com" },
  ],
};
