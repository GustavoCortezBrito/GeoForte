import {
  Drill,
  Hammer,
  CircleDot,
  Component,
  Boxes,
  Mountain,
  Warehouse,
  Compass,
  type LucideIcon,
} from "lucide-react";

// ─── Services Data ───
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Página própria do serviço (lib/servicos.ts), quando existe. */
  page?: string;
  /** Artigo do blog que explica a técnica, para os serviços que ainda não têm página própria. */
  article?: string;
}

export const services: Service[] = [
  {
    id: "helice-continua",
    title: "Estacas Hélice Contínua Monitorada",
    description:
      "Técnica de alta produtividade com monitoramento eletrônico em tempo real, ideal para obras urbanas com controle de vibração e ruído.",
    icon: Drill,
    page: "/servicos/estaca-helice-continua",
  },
  {
    id: "escavadas",
    title: "Estacas Escavadas",
    description:
      "Execução de estacas de grande diâmetro para projetos que exigem alta capacidade de carga em solos com camadas resistentes.",
    icon: CircleDot,
    article: "/blog/estaca-escavada-quando-usar",
  },
  {
    id: "franki",
    title: "Estacas Franki",
    description:
      "Estacas cravadas com base alargada, proporcionando elevada capacidade de carga para estruturas de grande porte.",
    icon: Hammer,
    article: "/blog/estaca-franki-base-alargada",
  },
  {
    id: "metalicas",
    title: "Estacas Metálicas",
    description:
      "Perfis de aço cravados para fundações profundas em locais com difícil acesso ou onde é preciso atravessar camadas resistentes.",
    icon: Component,
    page: "/servicos/estacas-metalicas",
  },
  {
    id: "pre-moldadas",
    title: "Estacas Pré-Moldadas",
    description:
      "Estacas de concreto pré-moldado com alta resistência, fabricadas em usina com rigoroso controle de qualidade.",
    icon: Boxes,
    article: "/blog/estacas-pre-moldadas-de-concreto",
  },
  {
    id: "melhoramento-solo",
    title: "Melhoramentos do Solo",
    description:
      "Técnicas especializadas para aumentar a capacidade de suporte do solo e reduzir recalques em terrenos desafiadores.",
    icon: Mountain,
    article: "/blog/melhoramento-de-solo",
  },
  {
    id: "pre-fabricadas",
    title: "Estruturas Pré-Fabricadas",
    description:
      "Soluções em estruturas pré-fabricadas de concreto para galpões, edifícios e obras industriais com agilidade e qualidade.",
    icon: Warehouse,
  },
  {
    id: "projetos",
    title: "Projetos de Fundação e Estruturas",
    description:
      "Elaboração de projetos técnicos de engenharia de fundação e estruturas com análise completa do subsolo.",
    icon: Compass,
  },
];

// ─── Stats Data ───
export interface Stat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
}

export const stats: Stat[] = [
  { value: 1995, suffix: "", label: "Ano de Fundação" },
  { value: 1500, suffix: "", prefix: "+", label: "Obras Executadas" },
  { value: 3.3, suffix: "M", prefix: "+", label: "Metros de Estacas" },
  { value: 250, suffix: "", prefix: "+", label: "Clientes Recorrentes" },
  { value: 26, suffix: "", label: "Equipamentos" },
];

// ─── Integrated Solution Data ───
export interface SolutionStep {
  number: string;
  title: string;
  description: string;
  details: string;
}

export const solutionSteps: SolutionStep[] = [
  {
    number: "01",
    title: "Análise Integrada do Projeto",
    description:
      "A fundação é o primeiro passo de todo grande projeto. A escolha certa da técnica e a respectiva abordagem de execução pode oportunizar ganhos de produtividade e economia.",
    details:
      "A Geoforte oferece seus 30 anos de experiência, em mais de 1500 projetos, a serviço do cliente, realizando uma análise integrada e propondo as melhores soluções e abordagens.",
  },
  {
    number: "02",
    title: "Logística Completa na Execução",
    description:
      "Paradas por falta ou não-conformidade de insumos e equipamentos geram atrasos de cronograma e baixa produtividade.",
    details:
      "A solução integrada da Geoforte compreende toda a etapa de execução da fundação, incluindo logística e fornecimento de insumos (concreto, aço etc), pessoal técnico e equipamentos.",
  },
  {
    number: "03",
    title: "Controle de Qualidade",
    description:
      "A atenção às melhores práticas operacionais e o respeito às normas de segurança são a garantia de um projeto econômico e dentro do cronograma.",
    details:
      "A Geoforte oferece qualidade e credibilidade com um corpo de engenharia qualificado, investimento contínuo em equipamentos e reportes de produtividade diários.",
  },
];

// ─── Projects Data ───
export interface Project {
  title: string;
  /** Só quando a localização é conhecida: nada é afirmado sem registro. */
  location?: string;
  type: string;
  /**
   * Foto da obra. Sem foto, a obra fica fora da lista da home (ver Projects)
   * até que uma chegue — não se usa imagem genérica no lugar.
   */
  image?: string;
  /** Descreve só o que se vê na foto. */
  alt?: string;
  /** Ponto da foto que não pode sair do recorte (CSS object-position). */
  focus?: string;
  /** Foto em pé (3:4): aparece inteira, sem recorte, numa fileira de retratos. */
  portrait?: boolean;
  /**
   * Página de serviço da técnica vista na foto (slug de lib/servicos). Mesma
   * associação que as páginas de serviço já mostram nas fotos de obra.
   */
  service?: "estaca-helice-continua" | "contencao-cortina-de-estacas" | "estacas-metalicas";
  /**
   * Foto de terceiros com licença livre. O crédito completo (autor, título,
   * licença e alterações) fica em Termos de Uso › Créditos de imagens, não sob a foto.
   */
  credit?: {
    title: string;
    author: string;
    license: string;
    licenseUrl: string;
    source: string;
    changes: string;
  };
}

// Obras e fotos são as da proposta GEO 2701A/25 (contenção) e GEO 2993A/26
// (fundações), enviadas pela equipe. Fotos reais, sem tratamento: só recorte.
// Localização "Salvador, BA" vale só para as contenções (Anexo B da proposta);
// nas fundações o local ainda não foi informado.
export const projects: Project[] = [
  {
    title: "Mana Kai",
    location: "Salvador, BA",
    type: "Contenção em cortina de estacas justapostas",
    service: "contencao-cortina-de-estacas",
    image: "/images/obras/mana-kai-cortina.jpg",
    alt: "Cortina de estacas com vigas de concreto ao longo da escavação, sob céu azul",
    focus: "50% 48%",
  },
  {
    title: "Nouvelle Blues",
    location: "Salvador, BA",
    type: "Contenção em cortina de estacas justapostas",
    service: "contencao-cortina-de-estacas",
    image: "/images/obras/nouvelle-blues.jpg",
    alt: "Execução da cortina de estacas junto a edificações vizinhas",
    focus: "50% 50%",
  },
  {
    title: "Imbuí Class",
    location: "Salvador, BA",
    type: "Contenção em cortina de estacas justapostas",
    service: "contencao-cortina-de-estacas",
    image: "/images/obras/imbui-class.jpg",
    alt: "Cortina de estacas concluída em planta curva",
    focus: "50% 40%",
  },
  {
    title: "Villaggio Jardins",
    type: "Fundações",
    service: "estacas-metalicas",
    image: "/images/obras/villaggio-jardins.jpg",
    alt: "Equipamentos com torre e perfis metálicos cravados na frente de trabalho",
    portrait: true,
  },
  {
    title: "Poços Carmópolis",
    type: "Fundações",
    service: "estacas-metalicas",
    image: "/images/obras/pocos-carmopolis.jpg",
    alt: "Estaca metálica tubular no bate-estacas, com marcações de comprimento ao longo do fuste",
    portrait: true,
  },
  {
    title: "Beach Class Jagauribe",
    type: "Fundações",
    service: "estacas-metalicas",
    image: "/images/obras/beach-class-jagauribe.jpg",
    alt: "Bate-estacas e perfis metálicos na frente de trabalho, com edifícios em construção ao fundo",
    portrait: true,
  },
  {
    title: "Adorato Cabula",
    type: "Fundações",
    service: "estaca-helice-continua",
    image: "/images/obras/adorato-cabula.jpg",
    alt: "Perfuratriz com trado helicoidal em operação, junto à contenção em concreto",
    portrait: true,
  },
  // Foto de terceiros (Wikimedia Commons, licença livre), não da Geoforte: o crédito
  // fica em Termos de Uso › Créditos de imagens. É a melhor foto livre da fachada que
  // existe (só há duas, ambas noturnas, do mesmo autor). O Parque Shopping Bahia fica
  // em Lauro de Freitas; como o local "Salvador" do cadastro antigo não bate, o local
  // não é exibido até a equipe confirmar.
  {
    title: "Parque Shopping",
    type: "Comercial",
    image: "/images/obras/parque-shopping-bahia.jpg",
    alt: "Fachada do Parque Shopping Bahia à noite, com o letreiro iluminado e as árvores do jardim",
    focus: "50% 40%",
    credit: {
      title: "Parque Shopping Bahia 06",
      author: "Amancio do Compromisso",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.pt-br",
      source: "https://commons.wikimedia.org/wiki/File:Parque_Shopping_Bahia_06.jpg",
      changes: "recortada e redimensionada",
    },
  },
  // Sem foto própria ainda: ficam fora da lista até que a equipe mande uma.
  {
    title: "Shopping Conquista",
    location: "Vitória da Conquista, BA",
    type: "Comercial",
  },
  {
    title: "Centro de Distribuição Correios",
    location: "Simões Filho, BA",
    type: "Industrial / Logístico",
  },
];

// Registros de obras executadas ainda sem o nome informado: aparecem como
// galeria, sem legenda que afirme obra ou local. Quando a equipe disser de qual
// obra é cada uma, ela passa para a lista acima.
export const workPhotos = [
  {
    src: "/images/obras/registro-cortina-1.jpg",
    alt: "Cortina de estacas com viga de concreto no topo e armação montada a meia altura",
  },
  {
    src: "/images/obras/registro-perfuratriz-cortina.jpg",
    alt: "Perfuratriz com trado helicoidal diante de uma cortina de estacas, junto a uma encosta",
  },
  {
    src: "/images/obras/registro-cortina-2.jpg",
    alt: "Cortina de estacas vista de frente, com viga de concreto no topo",
  },
  {
    src: "/images/obras/registro-perfuratriz-torre.jpg",
    alt: "Torre de perfuratriz com trado helicoidal em canteiro de obra, sob céu nublado",
  },
];

// ─── Escritório ───
// Fotos do complexo Hangar Business Park, enviadas pela equipe.
export const officePhotos = [
  {
    src: "/images/obras/hangar-jardim.jpg",
    alt: "Prédios envidraçados e jardim do Hangar Business Park",
  },
  {
    src: "/images/obras/hangar-espelho-dagua.jpg",
    alt: "Espelho d'água com palmeiras no Hangar Business Park",
  },
];

// ─── Navigation ───
// Links com "/" na frente: funcionam tanto na home (o navegador só rola até
// a âncora, sem recarregar) quanto nas demais páginas (navega para a home e
// já chega na seção certa).
// Serviços abre o submenu com as páginas próprias (Navbar); os demais vão para
// as páginas de cada assunto. Solução Integrada e Trajetória ficam em /empresa.
export const navLinks = [
  { href: "/#inicio", label: "Início" },
  { href: "/#servicos", label: "Serviços" },
  { href: "/projetos", label: "Projetos" },
  { href: "/empresa", label: "Empresa" },
  { href: "/blog", label: "Blog" },
  { href: "/contato", label: "Contato" },
];

// Páginas próprias de serviço (lib/servicos.ts), no submenu "Serviços".
// Fica aqui, e não importado de lib/servicos, para o menu não levar o texto
// das páginas para o navegador.
export const serviceNav = [
  {
    href: "/servicos/estaca-helice-continua",
    label: "Hélice contínua monitorada",
    note: "Estacas moldadas no local, com monitoramento eletrônico",
  },
  {
    href: "/servicos/contencao-cortina-de-estacas",
    label: "Contenção em cortina de estacas",
    note: "Paredes de estacas para escavar subsolos",
  },
  {
    href: "/servicos/estacas-metalicas",
    label: "Estacas metálicas",
    note: "Perfis e tubos de aço cravados",
  },
];

// ─── Company Info ───
export const companyInfo = {
  name: "Geoforte Fundações",
  // Razão social e CNPJ da proposta comercial mais recente (GEO 2701A/25). Antes o
  // site usava "Geoforte Fundações e Engenharia Ltda"; o site antigo (2013) dizia
  // "Geoforte Fundações Engenharia Ltda". Confirmar com a equipe qual vale hoje.
  fullName: "Geofor Obras de Fundações Ltda",
  cnpj: "26.214.785/0001-99",
  slogan: "Qualidade do projeto à execução!",
  phone: "(71) 3341-2918",
  whatsapp: "5571970082005",
  email: "contato@geoforte.com.br",
  address: {
    street: "Av. Luís Viana Filho, 13223",
    complement: "Hangar Business Park, Sala 419",
    neighborhood: "São Cristóvão",
    city: "Salvador",
    state: "BA",
    cep: "41500-300",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/geoforte-fundacoes/home/",
    instagram: "https://www.instagram.com/geoforte.fundacoes/",
    facebook: "https://www.facebook.com/geofortefundacoes/?locale=pt_BR",
  },
  mission:
    "Por meio da melhoria contínua de pessoas, processos e tecnologias, fornecer uma solução completa em fundações, do projeto à execução, colaborando para a eficiência e produtividade de nossos clientes.",
  principles: [
    "A produtividade e satisfação do cliente em primeiro lugar.",
    "Pessoas são a base da excelência.",
    "Investimento contínuo em equipamentos e tecnologia.",
    "Busca pela qualidade total e conformidade dos processos.",
    "Respeito ao meio ambiente e às melhores práticas em segurança.",
  ],
};

// ─── Google Maps ───
export function googleMapsUrl() {
  const a = companyInfo.address;
  const query = `${a.street}, ${a.complement}, ${a.neighborhood}, ${a.city} - ${a.state}, ${a.cep}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
