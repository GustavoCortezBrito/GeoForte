import {
  EscavadaIcon,
  FrankiIcon,
  HeliceIcon,
  MetalicaIcon,
  PreFabricadaIcon,
  PreMoldadaIcon,
  ProjetoIcon,
  type IconComponent,
} from "@/components/ui/TechIcons";

// ─── Services Data ───
export interface Service {
  id: string;
  title: string;
  description: string;
  /** Desenho da técnica (components/ui/TechIcons). */
  icon: IconComponent;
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
    icon: HeliceIcon,
    page: "/servicos/estaca-helice-continua",
  },
  {
    id: "escavadas",
    title: "Estacas Escavadas",
    description:
      "Execução de estacas de grande diâmetro para projetos que exigem alta capacidade de carga em solos com camadas resistentes.",
    icon: EscavadaIcon,
    article: "/blog/estaca-escavada-quando-usar",
  },
  {
    id: "franki",
    title: "Estacas Franki",
    description:
      "Estacas cravadas com base alargada, proporcionando elevada capacidade de carga para estruturas de grande porte.",
    icon: FrankiIcon,
    article: "/blog/estaca-franki-base-alargada",
  },
  {
    id: "metalicas",
    title: "Estacas Metálicas",
    description:
      "Perfis de aço cravados para fundações profundas em locais com difícil acesso ou onde é preciso atravessar camadas resistentes.",
    icon: MetalicaIcon,
    page: "/servicos/estacas-metalicas",
  },
  {
    id: "pre-moldadas",
    title: "Estacas Pré-Moldadas",
    description:
      "Estacas de concreto pré-moldado com alta resistência, fabricadas em usina com rigoroso controle de qualidade.",
    icon: PreMoldadaIcon,
    article: "/blog/estacas-pre-moldadas-de-concreto",
  },
  {
    id: "pre-fabricadas",
    title: "Estruturas Pré-Fabricadas",
    description:
      "Soluções em estruturas pré-fabricadas de concreto para galpões, edifícios e obras industriais com agilidade e qualidade.",
    icon: PreFabricadaIcon,
  },
  {
    id: "projetos",
    title: "Projetos de Fundações, Contenções e Estruturas",
    description:
      "Elaboração de projetos técnicos de engenharia de fundações, contenções e estruturas, com análise completa do subsolo.",
    icon: ProjetoIcon,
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
  { value: 200, suffix: "", prefix: "+", label: "Clientes Ativos" },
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
      "A Geoforte oferece qualidade e credibilidade com um corpo de engenharia qualificado, investimento contínuo em equipamentos e reportes de produtividade diários. As obras são gerenciadas em software, com relatórios digitais, e o cliente acessa a pasta digital da sua obra, com toda a documentação e o histórico em tempo real.",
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
  credit?:
    | {
        kind: "licenca";
        title: string;
        author: string;
        license: string;
        licenseUrl: string;
        source: string;
        changes: string;
      }
    | {
        /** Foto de divulgação de terceiros, usada com autorização de quem a detém. */
        kind: "autorizada";
        owner: string;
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
  // Foto de divulgação do próprio shopping (não da Geoforte), usada com a autorização
  // que a empresa informou em 09/12/2026 (guardar a autorização por escrito). O crédito
  // fica em Termos de Uso › Créditos de imagens. A imagem tem 680 px de largura: trocar
  // pela original em alta quando o shopping enviar. O Parque Shopping Bahia fica em
  // Lauro de Freitas; como o local "Salvador" do cadastro antigo não bate, o local não
  // é exibido até a equipe confirmar.
  {
    title: "Parque Shopping",
    type: "Comercial",
    image: "/images/obras/parque-shopping-bahia.jpg",
    alt: "Fachada do Parque Shopping Bahia, com o letreiro sobre o painel verde e o estacionamento em primeiro plano, de dia",
    focus: "30% 45%",
    credit: { kind: "autorizada", owner: "Parque Shopping Bahia" },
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
    caption: "Cortina de estacas com viga de coroamento",
    note: "Registro de obra",
    alt: "Cortina de estacas com viga de concreto no topo e armação montada a meia altura",
    temas: ["cortinas"],
  },
  {
    src: "/images/obras/registro-perfuratriz-cortina.jpg",
    caption: "Perfuratriz diante da cortina de estacas",
    note: "Registro de obra",
    alt: "Perfuratriz com trado helicoidal diante de uma cortina de estacas, junto a uma encosta",
    temas: ["helice", "cortinas"],
  },
  {
    src: "/images/obras/registro-cortina-2.jpg",
    caption: "Cortina de estacas vista de frente",
    note: "Registro de obra",
    alt: "Cortina de estacas vista de frente, com viga de concreto no topo",
    temas: ["cortinas"],
  },
  {
    src: "/images/obras/registro-perfuratriz-torre.jpg",
    caption: "Torre de perfuratriz com trado helicoidal",
    note: "Registro de obra",
    alt: "Torre de perfuratriz com trado helicoidal em canteiro de obra, sob céu nublado",
    temas: ["helice"],
  },
];

// Fotos de obra e de equipamentos enviadas pelo Elias (dezembro/2026), sem nome de
// obra nem local. Cada alt descreve só o que se vê. As originais ficam fora do Git
// ("fotos elias/"); aqui estão as versões redimensionadas, sem dados de origem.
// Três das 12 fotos do Elias eram as originais, em resolução maior, de fotos que já
// estavam no site (Adorato Cabula, Beach Class e Poços Carmópolis): entraram no lugar
// delas, em vez de aparecerem duas vezes.
// `wide`: foto horizontal, que ocupa duas colunas na galeria de Projetos.
export interface CampoPhoto {
  src: string;
  alt: string;
  /** Legenda curta do que se vê (a foto não tem nome de obra). */
  caption?: string;
  note?: string;
  temas: string[];
  focus?: string;
  wide?: boolean;
}

export const campoPhotos: Record<string, CampoPhoto> = {
  helice1: {
    src: "/images/obras/campo/campo-helice-1.jpg",
    caption: "Perfuratriz em escavação junto a um edifício",
    note: "Registro de obra",
    alt: "Perfuratriz com trado helicoidal em escavação ao lado de um edifício alto, com a equipe de capacete junto à máquina",
    temas: ["helice"],
    focus: "55% 55%",
  },
  premoldada1: {
    src: "/images/obras/campo/campo-premoldada-1.jpg",
    caption: "Estacas pré-moldadas cravadas em fileiras",
    note: "Registro de obra",
    alt: "Canteiro visto de cima, com estacas de concreto cravadas em fileiras e outras no solo, caminhão com guindaste e bate-estacas",
    temas: ["pre-moldadas"],
    focus: "50% 55%",
  },
  premoldada2: {
    src: "/images/obras/campo/campo-premoldada-2.jpg",
    caption: "Canteiro de estacas pré-moldadas",
    note: "Registro de obra",
    alt: "Canteiro de terra vermelha com silos de concreto, caminhão betoneira, estacas cravadas e outras deitadas no solo",
    temas: ["pre-moldadas"],
    focus: "50% 55%",
    wide: true,
  },
  premoldada3: {
    src: "/images/obras/campo/campo-premoldada-3.jpg",
    caption: "Estacas cravadas e cortadas, vistas de cima",
    note: "Registro de obra",
    alt: "Canteiro visto de cima: estacas de concreto cravadas e cortadas, outras no solo, equipamentos de cravação e equipe de verde",
    temas: ["pre-moldadas"],
    focus: "50% 50%",
  },
  premoldada4: {
    src: "/images/obras/campo/campo-premoldada-4.jpg",
    caption: "Dois bate-estacas na linha de cravação",
    note: "Registro de obra",
    alt: "Dois bate-estacas entre estacas de concreto cravadas em fileira, sob céu azul",
    temas: ["pre-moldadas"],
    focus: "55% 45%",
    wide: true,
  },
  equip1: {
    src: "/images/obras/campo/campo-equip-1.jpg",
    caption: "Caminhão com equipamento de lança",
    note: "Registro de obra",
    alt: "Caminhão com equipamento de lança montado na carroceria, ao lado de prédios, com operários junto ao equipamento",
    temas: ["equipamentos"],
    focus: "60% 50%",
  },
  equip2: {
    src: "/images/obras/campo/campo-equip-2.jpg",
    caption: "Equipamento de cravação entre edifícios",
    note: "Registro de obra",
    alt: "Equipamento de cravação com torre alta e tubo de aço no centro de uma escavação, cercado por edifícios altos",
    temas: ["equipamentos"],
    focus: "50% 40%",
  },
  equip3: {
    src: "/images/obras/campo/campo-equip-3.jpg",
    caption: "Perfuratriz e escavadeira no alto de uma encosta",
    note: "Registro de obra",
    alt: "Perfuratriz e escavadeira no alto de uma encosta, com feixes de aço dispostos ao longo do talude em primeiro plano",
    temas: ["equipamentos"],
    focus: "50% 50%",
  },
  equip4: {
    src: "/images/obras/campo/campo-equip-4.jpg",
    caption: "Perfuratriz Geoforte exposta em feira",
    note: "Registro de obra",
    alt: "Perfuratriz de hélice contínua com a marca Geoforte, exposta em um estande de feira",
    temas: ["equipamentos"],
    focus: "50% 55%",
  },
};

/** Temas do filtro dos registros de obra (página /projetos). */
export const registroTemas = [
  { id: "cortinas", label: "Cortinas de estacas" },
  { id: "helice", label: "Hélice contínua" },
  { id: "pre-moldadas", label: "Pré-moldadas" },
  { id: "equipamentos", label: "Equipamentos" },
];

/** Todos os registros (os 4 anteriores e as 12 novas), na ordem em que aparecem em "Todos". */
export const registroPhotos: CampoPhoto[] = [
  workPhotos[0],
  campoPhotos.helice1,
  campoPhotos.premoldada1,
  workPhotos[3],
  campoPhotos.premoldada3,
  campoPhotos.premoldada4,
  workPhotos[2],
  campoPhotos.equip2,
  campoPhotos.equip1,
  workPhotos[1],
  campoPhotos.equip3,
  campoPhotos.premoldada2,
  campoPhotos.equip4,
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
    // Igual ao Perfil da Empresa no Google ("13223 - Hangar 6 - Sala 419"), confirmado na reunião de 09/12/2026.
    complement: "Hangar Business Park, Hangar 6, Sala 419",
    neighborhood: "São Cristóvão",
    city: "Salvador",
    state: "BA",
    cep: "41500-300",
  },
  // Perfis da empresa, conferidos em 24/12/2026 (página da empresa no LinkedIn,
  // Instagram e Página do Facebook). Alimentam o rodapé e o `sameAs` dos dados
  // estruturados: se a equipe trocar de perfil, basta mudar aqui.
  social: {
    linkedin: "https://www.linkedin.com/company/geoforte-fundacoes/",
    instagram: "https://www.instagram.com/geoforte.fundacoes/",
    facebook: "https://www.facebook.com/geofortefundacoes/",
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
