export const BUSINESS = {
  name: "JE Soluções Elétricas",
  technician: "Júnior",
  phoneDisplay: "(48) 99938-5786",
  phoneRaw: "5548999385786",
  telHref: "tel:+5548999385786",
  hours: "Segunda a sexta-feira, das 08h00 às 18h00",
  hoursShort: "Seg a Sex • 08h às 18h",
  coverage: "Região Central de São José e toda a Grande Florianópolis - SC",
  coverageShort: "GRANDE FLORIANÓPOLIS • SC",
  rating: "5,0",
  reviewCount: 79,
  defaultWhatsAppUrl:
    "https://wa.me/5548999385786?text=Ol%C3%A1%2C+J%C3%BAnior%21+Vim+pelo+site+da+JE+Solu%C3%A7%C3%B5es+El%C3%A9tricas+e+gostaria+de+solicitar+um+atendimento+ou+or%C3%A7amento.",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(message)}`;
}

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: "SERVIÇOS", href: "#servicos" },
  { label: "SEGURANÇA", href: "#seguranca" },
  { label: "AVALIAÇÕES", href: "#avaliacoes" },
  { label: "COBERTURA", href: "#cobertura" },
  { label: "CONTATO", href: "#contato" },
];

export interface HeroPillar {
  id: string;
  title: string;
  subtitle: string;
  iconName: "star" | "map-pin" | "shield-check" | "clock";
}

export const HERO_PILLARS: HeroPillar[] = [
  {
    id: "rating",
    title: "Nota 5,0 ★ no Google",
    subtitle: "79 avaliações verificadas de clientes",
    iconName: "star",
  },
  {
    id: "onsite",
    title: "Atendimento no Local",
    subtitle: "Diretamente no seu imóvel em toda a região",
    iconName: "map-pin",
  },
  {
    id: "safety",
    title: "Segurança & Normas",
    subtitle: "Vistorias, laudos técnicos e SPDA",
    iconName: "shield-check",
  },
  {
    id: "hours",
    title: "Seg a Sex • 08h às 18h",
    subtitle: "São José e Grande Florianópolis",
    iconName: "clock",
  },
];

export type ServiceCategoryId =
  | "all"
  | "infraestrutura"
  | "manutencao"
  | "seguranca"
  | "mobilidade";

export interface ServiceFront {
  id: Exclude<ServiceCategoryId, "all">;
  index: string;
  filterLabel: string;
  category: string;
  title: string;
  summary: string;
  items: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const SERVICE_FILTERS: { id: ServiceCategoryId; label: string }[] = [
  { id: "all", label: "Todos os Serviços" },
  { id: "infraestrutura", label: "Infraestrutura" },
  { id: "manutencao", label: "Manutenção" },
  { id: "seguranca", label: "Segurança & SPDA" },
  { id: "mobilidade", label: "Mobilidade Elétrica" },
];

export const SERVICES: ServiceFront[] = [
  {
    id: "infraestrutura",
    index: "01",
    filterLabel: "Infraestrutura",
    category: "INFRAESTRUTURA E PROJETOS",
    title: "Padrão de Entrada, Quadros e Circuitos",
    summary:
      "Estruturação completa para residências e estabelecimentos comerciais com dimensionamento seguro de carga e organização técnica.",
    items: [
      "Projetos e montagem de padrão de entrada",
      "Montagem e adequação de quadros de energia e distribuição",
      "Infraestrutura elétrica residencial e comercial",
      "Dimensionamento e adequação de circuitos para fornos, máquinas e alta potência",
    ],
    image: "/images/srv-quadros.jpg",
    imageAlt:
      "Quadro de distribuição elétrica montado com disjuntores organizados e barramento de cobre",
    whatsappMessage:
      "Olá, Júnior! Vim pelo site da JE Soluções Elétricas e gostaria de solicitar um orçamento para Infraestrutura e Projetos (padrão de entrada / quadro de energia / circuitos).",
  },
  {
    id: "manutencao",
    index: "02",
    filterLabel: "Manutenção",
    category: "MANUTENÇÃO ELÉTRICA",
    title: "Preventiva, Corretiva e Emergências",
    summary:
      "Diagnóstico preciso e intervenção ágil no endereço do cliente para restabelecer o fornecimento e eliminar falhas elétricas.",
    items: [
      "Manutenção elétrica preventiva e corretiva",
      "Manutenção e instalação de chuveiros e torneiras elétricas",
      "Restabelecimento de energia e reparos emergenciais",
    ],
    image: "/images/srv-manutencao.jpg",
    imageAlt:
      "Eletricista profissional com EPI realizando inspeção técnica em painel elétrico com multímetro",
    whatsappMessage:
      "Olá, Júnior! Vim pelo site da JE Soluções Elétricas e preciso de atendimento para Manutenção Elétrica / reparo emergencial.",
  },
  {
    id: "seguranca",
    index: "03",
    filterLabel: "Segurança & SPDA",
    category: "SEGURANÇA E NORMAS TÉCNICAS",
    title: "Vistorias, Laudos e Sistemas SPDA",
    summary:
      "Proteção patrimonial e conformidade rigorosa com as normas técnicas vigentes para edificações residenciais e comerciais.",
    items: [
      "Vistorias e laudos técnicos dentro das normas vigentes",
      "Instalação e manutenção de sistemas de SPDA (para-raios)",
    ],
    image: "/images/srv-spda.jpg",
    imageAlt:
      "Sistema de proteção contra descargas atmosféricas SPDA e para-raios instalado em cobertura comercial",
    whatsappMessage:
      "Olá, Júnior! Vim pelo site da JE Soluções Elétricas e gostaria de solicitar uma vistoria, laudo técnico ou serviço de SPDA (para-raios).",
  },
  {
    id: "mobilidade",
    index: "04",
    filterLabel: "Mobilidade Elétrica",
    category: "MOBILIDADE ELÉTRICA",
    title: "Carregadores para Veículos Elétricos",
    summary:
      "Instalação dedicada de carregadores automotivos e wallbox com proteção elétrica adequada à capacidade do imóvel.",
    items: [
      "Instalação de carregadores para veículos elétricos (carregadores automotivos / wallbox)",
      "Avaliação de carga, circuito dedicado e proteção compatível",
    ],
    image: "/images/srv-ev-charger.jpg",
    imageAlt:
      "Carregador de veículo elétrico wallbox instalado em garagem moderna",
    whatsappMessage:
      "Olá, Júnior! Vim pelo site da JE Soluções Elétricas e gostaria de solicitar um orçamento para instalação de carregador de veículo elétrico (wallbox).",
  },
];

export interface TechnicalStandard {
  index: string;
  title: string;
  description: string;
}

export const TECHNICAL_STANDARDS: TechnicalStandard[] = [
  {
    index: "01",
    title: "Prontidão e Rapidez",
    description:
      "Agilidade real para restabelecer energia e resolver reparos emergenciais.",
  },
  {
    index: "02",
    title: "Pontualidade Comprometida",
    description:
      "Atendimento com horário alinhado diretamente no endereço do cliente.",
  },
  {
    index: "03",
    title: "Normas Técnicas Vigentes",
    description:
      "Execução limpa, segura e dentro das exigências técnicas em cada quadro e circuito.",
  },
  {
    index: "04",
    title: "Da Casa ao Comercial",
    description:
      "Experiência tanto em serviços essenciais quanto em projetos complexos e carregadores veiculares.",
  },
];

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: "01",
    title: "Contato pelo WhatsApp",
    description:
      "Atendimento direto com o Júnior pelo (48) 99938-5786, sem intermediários.",
  },
  {
    index: "02",
    title: "Descrição da Demanda ou Emergência",
    description:
      "Alinhamento claro do serviço necessário — de reparo emergencial a projeto, laudo ou wallbox.",
  },
  {
    index: "03",
    title: "Atendimento Técnico no Seu Endereço",
    description:
      "Visita pontual diretamente no seu imóvel residencial ou comercial em São José e Grande Florianópolis.",
  },
  {
    index: "04",
    title: "Execução Segura & Revisão Final",
    description:
      "Serviço executado com cuidado, organização e rigoroso cumprimento das normas técnicas de segurança.",
  },
];

export const REVIEW_HIGHLIGHTS: string[] = [
  "Prontidão e rapidez no atendimento",
  "Pontualidade",
  "Cuidado técnico",
  "Profissionalismo",
  "Cumprimento das normas de segurança",
];

export const FEATURED_TESTIMONIAL = {
  quote:
    "O Júnior me atendeu prontamente, foi pontual e realizou o serviço com rapidez, cuidado e profissionalismo, restabelecendo a energia da empresa após o roubo da fiação.",
  source: "Avaliação pública verificada no Google • Grande Florianópolis",
} as const;
