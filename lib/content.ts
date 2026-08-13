export const site = {
  name: "Clínica Patrícia Vieira",
  tagline: "A clínica mais linda de Atibaia",
  city: "Atibaia, SP",
  crosp: "CROSP 138.008",
  whatsappNumber: "5511958302938",
  phoneDisplay: "(11) 95830-2938",
  instagramClinic: "clinicapatriciavieira",
  instagramPatricia: "drapatriciavieira",
  defaultWhatsappMessage: "Olá, tudo bem? Queria fazer um agendamento na clínica.",
};

export const logos = {
  iconBlack: "/images/logos/logo-patricia-preta.png",
  iconWhite: "/images/logos/logo-patricia-branca.png",
  fullBlack: "/images/logos/logo-patricia-full-preta.png",
  fullWhite: "/images/logos/logo-patricia-full-branca.png",
};

export function whatsappUrl(message: string = site.defaultWhatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const address = {
  line1: "R. Luiz Alberto Vieira dos Santos, 18 - Sl 215",
  line2: "Vila Santista, Atibaia - SP",
  zip: "12941-030",
};

export const fullAddress = `${address.line1}, ${address.line2}, ${address.zip}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  `${site.name}, ${fullAddress}`
)}&output=embed`;

export const mapsReviewUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${site.name}, ${fullAddress}`
)}`;

export type GoogleReview = {
  name: string;
  quote: string;
};

export const googleReviews: GoogleReview[] = [
  {
    name: "Karen Zendaya",
    quote:
      "O lugar é incrível, Já tenho 5 Anos que vou só com as Dras, Elas são um amores! Os preços são acessíveis e de ótima qualidade, Minhas lentes são maravilhosas!",
  },
  {
    name: "Carolina Ayumi Nishimaki",
    quote:
      "A Dra. Patrícia é uma excelente profissional! O trabalho ficou perfeito! Com certeza a melhor da região e com um preço mais que justo.",
  },
  {
    name: "Daniela Diniz",
    quote:
      "Não tenho palavras pra descrever o quão humana e dedicada é a Doutora Patrícia Vieira. Seu consultório é perfeitamente limpo e organizado.",
  },
  {
    name: "Bárbara Fonseca",
    quote:
      "Dra Patrícia é incrível! Profissionalmente e como pessoa. Fui muito bem atendida na clínica e indico de olhos fechados. Serviço excelente, a melhor da região!",
  },
  {
    name: "Pedro Astrini",
    quote:
      "Dr. Patrícia é muito profissional, atenciosa e paciente! Fizemos implante de faceta de resina, que resolveu a parte estética de um bruxismo (desgaste) de anos. O resultado ficou excelente!",
  },
  {
    name: "Gabriela Silva",
    quote:
      "Dra. Patrícia com toda certeza é a melhor! Atenciosa, profissional e um amor de pessoa ❤️",
  },
  {
    name: "Beatriz Maia Prado",
    quote: "Atendimento excelente, Dra Patrícia sempre muito atenciosa e competente.",
  },
  {
    name: "Lilian Maria de Lima",
    quote:
      "Difícil achar clínica em Atibaia com atendimento perfeito desde da recepção até dentista #melhordeatibaia #superrecomendo",
  },
];

export const navItems = [
  { href: "/", label: "Início" },
  { href: "/#clinica", label: "A Clínica" },
  { href: "/#especialidades", label: "Especialidades" },
  { href: "/#equipe", label: "Equipe" },
  { href: "/#resultados", label: "Resultados" },
  { href: "/faq", label: "FAQ" },
];

export type Specialty = {
  number: string;
  name: string;
  slug: string;
  description: string;
};

export const specialties: Specialty[] = [
  {
    number: "01",
    name: "Lentes de Contato Dental",
    slug: "lentes-de-contato-dental",
    description:
      "Assinatura da Dra. Patricia Vieira — naturalidade e delicadeza no sorriso, sem desgaste excessivo do dente.",
  },
  {
    number: "02",
    name: "Implantes",
    slug: "implantes",
    description:
      "Reposição de dentes ausentes com planejamento cuidadoso e tecnologia, devolvendo função e estética.",
  },
  {
    number: "03",
    name: "Ortodontia",
    slug: "ortodontia",
    description:
      "Alinhamento e correção da mordida para todas as idades, com acompanhamento próximo em cada etapa.",
  },
  {
    number: "04",
    name: "Clínica Geral",
    slug: "clinica-geral",
    description:
      "Diagnóstico, prevenção e manutenção da saúde bucal — a base de todo tratamento duradouro.",
  },
  {
    number: "05",
    name: "Próteses",
    slug: "proteses",
    description:
      "Reabilitação oral com conforto e estética, devolvendo confiança ao sorriso e à mastigação.",
  },
];

export type TechPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export const technologies: TechPhoto[] = [
  {
    src: "/images/tecnologia/tecnologia-scanner.png",
    alt: "Dra. Patricia analisando escaneamento 3D em scanner intraoral",
    caption: "Scanner intraoral",
  },
  {
    src: "/images/tecnologia/tecnologia-doutora.png",
    alt: "Dra. Patricia ao lado dos equipamentos da clínica",
    caption: "Equipamentos",
  },
  {
    src: "/images/tecnologia/ceramica.png",
    alt: "Detalhe de faceta cerâmica personalizada",
    caption: "Precisão",
  },
];

export const facadePhoto = {
  src: "/images/fachada-predio.png",
  alt: "Fachada do prédio onde fica a Clínica Patrícia Vieira, em Atibaia",
};

export const founder = {
  name: "Dra. Patricia Vieira",
  role: "Fundadora & CEO",
  specialty: "Odontologia Estética · Lentes de Contato Dental",
  cro: "CROSP 138.008",
  photo: "/images/dra-patricia.png",
};

export const teamPhoto = {
  src: "/images/equipe-vertical.png",
  alt: "Equipe da Clínica Patrícia Vieira",
};

export type ResultCase = {
  slug: string;
  src: string;
  alt: string;
  caption: string;
};

export const resultCases: ResultCase[] = [
  {
    slug: "caso-1",
    src: "/images/resultados/caso-1.png",
    alt: "Resultado de lentes de contato dental — caso 1",
    caption: "Caso 01",
  },
  {
    slug: "caso-2",
    src: "/images/resultados/caso-2.png",
    alt: "Resultado de lentes de contato dental — caso 2",
    caption: "Caso 02",
  },
  {
    slug: "caso-3",
    src: "/images/resultados/caso-3.png",
    alt: "Resultado de lentes de contato dental — caso 3",
    caption: "Caso 03",
  },
  {
    slug: "caso-4",
    src: "/images/resultados/caso-4.png",
    alt: "Resultado de lentes de contato dental — caso 4",
    caption: "Caso 04",
  },
];

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq: FaqItem[] = [
  {
    question: "Vocês atendem convênio odontológico?",
    answer: "Resposta a confirmar com a clínica.",
  },
  {
    question: "Quanto tempo dura o tratamento de lentes de contato dental?",
    answer: "Resposta a confirmar com a clínica.",
  },
  {
    question: "As lentes de contato desgastam o dente?",
    answer: "Resposta a confirmar com a clínica.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Resposta a confirmar com a clínica.",
  },
  {
    question: "Como agendar uma primeira avaliação?",
    answer: "Pelo WhatsApp, pelo botão presente em todas as páginas do site.",
  },
];
