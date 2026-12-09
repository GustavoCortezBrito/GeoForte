import {
  Activity,
  AudioWaveform,
  Clock,
  Columns3,
  Compass,
  Component,
  Drill,
  Droplets,
  Gauge,
  Hammer,
  RectangleHorizontal,
  Ruler,
  type LucideIcon,
} from "lucide-react";
import { campoPhotos } from "@/lib/data";

/**
 * Páginas de serviço (/servicos/<slug>): uma por serviço, para quem busca a
 * técnica pelo nome. O texto técnico vem dos artigos do blog e das propostas da
 * empresa (GEO 2701A/25, contenção, e GEO 2993A/26, fundações: cláusulas 2 e 3 e
 * regras de engenharia); nada de número, prazo ou obra sem registro. Conteúdo de engenharia:
 * pedir revisão da equipe ao alterar.
 */
export interface ServicePhoto {
  src: string;
  /** Descreve só o que se vê na foto. */
  alt: string;
  /** Nome da obra, quando conhecido, ou uma descrição curta do que se vê. */
  caption?: string;
  /** Linha de apoio: local da obra ou "Registro de obra". */
  note?: string;
  /** Ponto da foto que não pode sair do recorte. */
  focus?: string;
}

export interface ServicePage {
  slug: string;
  name: string;
  /** H1 da página. */
  title: string;
  /** Título para o Google, até ~49 caracteres (o site acrescenta "| Geoforte"). */
  seoTitle: string;
  description: string;
  intro: string;
  /** Ficha curta do topo da página (termo e valor), tirada do próprio conteúdo. */
  facts: { term: string; value: string; icon?: LucideIcon }[];
  cover: ServicePhoto & { focus?: string };
  steps: { title: string; text: string }[];
  when: string[];
  care: string[];
  /** O que a Geoforte fornece (escopo das propostas de projeto e execução). */
  delivers: string[];
  /** O que, em geral, fica a cargo da obra (cláusula 3 das propostas). */
  site: string[];
  photos: ServicePhoto[];
  faq: { q: string; a: string }[];
  /** Slugs de artigos do blog relacionados. */
  posts: string[];
}

export const servicePages: ServicePage[] = [
  {
    slug: "estaca-helice-continua",
    name: "Hélice contínua monitorada",
    title: "Estaca hélice contínua monitorada em Salvador",
    seoTitle: "Hélice contínua monitorada em Salvador",
    description:
      "Estaca hélice contínua monitorada em Salvador e em todo o Brasil: como é executada, quando usar, cuidados e como pedir um diagnóstico à Geoforte.",
    intro:
      "A Geoforte executa estacas hélice contínua com monitoramento eletrônico em tempo real, uma técnica de alta produtividade, indicada para obras urbanas pelo controle de vibração e ruído. Com sede em Salvador, a empresa atua em fundações desde 1995.",
    facts: [
      { term: "Execução", value: "Trado contínuo e concreto bombeado", icon: Drill },
      { term: "Registro", value: "Monitoramento eletrônico de cada estaca", icon: Activity },
      { term: "Vibração", value: "Baixa, sem cravação por impacto", icon: AudioWaveform },
      { term: "Lençol freático", value: "Funciona com nível d'água alto", icon: Droplets },
    ],
    cover: {
      src: "/images/obras/trado-helicoidal.jpg",
      alt: "Trado helicoidal contínuo de uma perfuratriz em operação",
      focus: "50% 42%",
    },
    steps: [
      {
        title: "Perfuração",
        text: "O trado helicoidal contínuo entra no solo até a profundidade de projeto. O próprio solo permanece nas hélices e mantém o furo estável.",
      },
      {
        title: "Concretagem",
        text: "O concreto é bombeado pelo tubo central enquanto o trado é retirado lentamente, ocupando o espaço deixado e sustentando as paredes.",
      },
      {
        title: "Armação",
        text: "Com o concreto ainda fresco, a gaiola de armadura é introduzida na estaca, quando o projeto prevê.",
      },
      {
        title: "Limpeza e arrasamento",
        text: "O material escavado é removido e o topo da estaca é preparado para receber o bloco de coroamento.",
      },
    ],
    when: [
      "Obras urbanas, perto de construções vizinhas.",
      "Solos sem obstruções, com camada resistente ao alcance do equipamento.",
      "Terrenos com lençol freático alto.",
      "Quando prazo e registro de qualidade por estaca são prioridade.",
    ],
    care: [
      "Matacões, blocos de rocha ou camadas muito resistentes podem impedir a perfuração.",
      "O acesso do equipamento e o fornecimento contínuo de concreto precisam estar garantidos.",
      "Vazios no solo podem aumentar o consumo de concreto.",
      "A perfuração gera material escavado, que precisa de local de descarte previsto.",
    ],
    delivers: [
      "Projeto executivo das fundações, a partir do projeto estrutural e da sondagem.",
      "ART no CREA referente ao projeto e à execução das estacas.",
      "Perfuratrizes com monitoramento eletrônico computadorizado, mobilizadas, operadas e mantidas pela Geoforte.",
      "Armaduras montadas (aço CA-50), içadas e instaladas logo após a concretagem.",
      "Concreto usinado bombeado por tubulação até a base da torre do equipamento, como exige o monitoramento.",
      "Controle tecnológico do concreto.",
      "Informe técnico dos serviços executados e das ocorrências de obra.",
    ],
    site: [
      "Área plana e desimpedida, com acesso livre para as perfuratrizes.",
      "Sondagens que caracterizem o solo no local.",
      "Água e energia elétrica trifásica perto da frente de trabalho.",
      "Locação das estacas com referências de nível.",
      "Remoção do material escavado (lameiro) das pistas e bota-fora.",
      "Blocos de coroamento, arrasamento das estacas e vigas de fundação.",
    ],
    photos: [
      {
        src: "/images/obras/perfuratriz-geoforte.jpg",
        alt: "Perfuratriz com a marca Geoforte e trado helicoidal, com a equipe de capacete em volta",
        caption: "Perfuratriz da Geoforte com trado helicoidal",
        note: "Registro de obra",
      },
      {
        src: "/images/obras/adorato-cabula.jpg",
        alt: "Perfuratriz com trado helicoidal em operação, junto à contenção em concreto",
        caption: "Adorato Cabula",
        note: "Obra de referência",
      },
      {
        src: "/images/obras/registro-perfuratriz-cortina.jpg",
        alt: "Perfuratriz com trado helicoidal diante de uma cortina de estacas, junto a uma encosta",
        caption: "Perfuratriz diante da cortina de estacas",
        note: "Registro de obra",
      },
      campoPhotos.helice1,
    ],
    faq: [
      {
        q: "A hélice contínua funciona abaixo do nível d'água?",
        a: "Sim. Como o furo é preenchido com concreto durante a retirada do trado, a técnica funciona em solos com lençol freático alto.",
      },
      {
        q: "Ela causa muita vibração?",
        a: "Não há cravação por impacto, por isso a vibração e o ruído são reduzidos em comparação com as estacas cravadas.",
      },
      {
        q: "O que fica registrado em cada estaca?",
        a: "Profundidade, velocidade de retirada do trado, pressão e volume de concreto injetado e esforços de perfuração, como rotação e torque.",
      },
      {
        q: "Por que não se usa caminhão com bomba-lança na concretagem?",
        a: "Por exigência do sistema de monitoramento computadorizado: o concreto chega por tubulação ou mangotes até a base da torre do equipamento, e não por bomba-lança articulada.",
      },
      {
        q: "Como é medido o concreto de cada estaca?",
        a: "Pelo volume registrado nos relatórios de injeção computadorizados da perfuratriz. Vazios no solo podem aumentar esse consumo.",
      },
      {
        q: "O que preciso enviar para receber uma proposta?",
        a: "A sondagem do terreno, o projeto estrutural com as cargas e informações sobre o acesso e as construções vizinhas.",
      },
    ],
    posts: [
      "estaca-helice-continua-monitorada",
      "controle-do-concreto-em-estacas",
      "como-escolher-o-tipo-de-estaca",
    ],
  },
  {
    slug: "contencao-cortina-de-estacas",
    name: "Contenção em cortina de estacas",
    title: "Contenção em cortina de estacas justapostas",
    seoTitle: "Contenção em cortina de estacas em Salvador",
    description:
      "Projeto executivo e execução de contenção em cortina de estacas justapostas em Salvador: etapas, quando usar, obras executadas e diagnóstico.",
    intro:
      "A cortina de estacas justapostas é uma parede de estacas executadas lado a lado antes da escavação, para conter o terreno em subsolos e divisas. A Geoforte desenvolve o projeto executivo geotécnico e executa a contenção, com obras realizadas em Salvador.",
    facts: [
      { term: "Quando", value: "Antes de escavar o subsolo", icon: Clock },
      { term: "Estacas", value: "Lado a lado, em geral hélice contínua", icon: Columns3 },
      { term: "Topo", value: "Unido por viga de coroamento", icon: RectangleHorizontal },
      { term: "Projeto", value: "Executivo geotécnico pela Geoforte", icon: Compass },
    ],
    cover: {
      src: "/images/obras/mana-kai-cortina.jpg",
      alt: "Cortina de estacas com vigas de concreto ao longo da escavação, sob céu azul",
      caption: "Mana Kai, Salvador",
      focus: "50% 48%",
    },
    steps: [
      {
        title: "Investigação e projeto",
        text: "A partir da sondagem, das cotas de escavação e da vizinhança, o projeto define diâmetro, comprimento, armadura e, quando necessário, os apoios da cortina.",
      },
      {
        title: "Execução das estacas",
        text: "As estacas são executadas lado a lado a partir do nível do terreno, em geral com hélice contínua monitorada.",
      },
      {
        title: "Armação",
        text: "As armaduras são içadas e instaladas nas estacas logo após a concretagem.",
      },
      {
        title: "Viga de coroamento",
        text: "O topo das estacas é arrasado e unido por uma viga de concreto.",
      },
      {
        title: "Escavação em etapas",
        text: "O terreno é escavado por fases, com tirantes ou escoras quando o projeto prevê.",
      },
    ],
    when: [
      "Subsolos em terrenos urbanos.",
      "Escavação junto a divisas e construções vizinhas.",
      "Pouco espaço para deixar o terreno em talude.",
      "Entorno sensível a vibração, com estacas perfuradas.",
    ],
    care: [
      "A sondagem precisa representar o terreno ao longo da cortina.",
      "Redes enterradas e fundações antigas devem ser mapeadas antes da perfuração.",
      "Estacas justapostas não formam uma parede estanque: havendo água, o projeto prevê drenagem ou tratamento.",
      "As construções vizinhas devem ser vistoriadas e, quando preciso, monitoradas.",
    ],
    delivers: [
      "Projeto executivo geotécnico das cortinas de contenção.",
      "ART no CREA.",
      "Perfuratrizes de hélice contínua com monitoramento eletrônico computadorizado.",
      "Mão de obra especializada para perfuração e concretagem das estacas.",
      "Armaduras montadas (aço CA-50), içadas e instaladas após a concretagem.",
      "Concreto usinado e bombeamento, com controle tecnológico.",
      "Informe técnico dos serviços executados e das ocorrências de obra.",
    ],
    site: [
      "Área plana e desimpedida ao longo da cortina.",
      "Sondagens e o mapeamento das redes enterradas (cadastro atualizado).",
      "Água e energia elétrica trifásica perto da frente de trabalho.",
      "Locação das cortinas com referências de nível.",
      "Bota-fora do solo escavado.",
      "Vigas de coroamento no topo das cortinas e arrasamento das estacas.",
    ],
    photos: [
      {
        src: "/images/obras/nouvelle-blues.jpg",
        alt: "Execução da cortina de estacas junto a edificações vizinhas",
        caption: "Nouvelle Blues",
        note: "Salvador, BA",
      },
      {
        src: "/images/obras/imbui-class.jpg",
        alt: "Cortina de estacas concluída em planta curva",
        caption: "Imbuí Class",
        note: "Salvador, BA",
      },
      {
        src: "/images/obras/registro-cortina-1.jpg",
        alt: "Cortina de estacas com viga de concreto no topo e armação montada a meia altura",
        caption: "Cortina de estacas com viga de coroamento",
        note: "Registro de obra",
      },
    ],
    faq: [
      {
        q: "Qual é a diferença para um muro de arrimo comum?",
        a: "As estacas da cortina são executadas a partir do nível do terreno, antes de escavar. Assim o terreno já está contido à medida que a escavação avança.",
      },
      {
        q: "A cortina segura a água?",
        a: "Estacas justapostas não formam uma parede estanque. Quando há água, o projeto prevê drenagem ou tratamento entre as estacas.",
      },
      {
        q: "Toda cortina precisa de tirantes?",
        a: "Não. Depende da altura escavada, do solo e das cargas vizinhas. Quem define é o projeto geotécnico.",
      },
      {
        q: "Dá para executar junto a prédios vizinhos e perto do mar?",
        a: "Sim. As cortinas que a Geoforte executou em Salvador incluem obras em terrenos litorâneos e junto a edificações existentes. A vistoria e, quando preciso, o monitoramento dos vizinhos fazem parte do planejamento.",
      },
      {
        q: "Quem faz o projeto da cortina?",
        a: "A Geoforte desenvolve o projeto executivo geotécnico das cortinas e executa a contenção, a partir da sondagem, das cotas de escavação e do levantamento da vizinhança.",
      },
      {
        q: "O que preciso enviar para receber uma proposta?",
        a: "Sondagem, levantamento topográfico, projeto com as cotas de escavação e informações sobre as edificações vizinhas.",
      },
    ],
    posts: [
      "cortina-de-estacas-justapostas",
      "fundacoes-e-vizinhanca-vibracao-e-ruido",
      "sondagem-spt-antes-do-projeto-de-fundacao",
    ],
  },
  {
    slug: "estacas-metalicas",
    name: "Estacas metálicas",
    title: "Estacas metálicas cravadas",
    seoTitle: "Estacas metálicas cravadas em Salvador",
    description:
      "Estacas metálicas cravadas em Salvador, em perfis e tubos de aço: como são executadas, quando usar e os cuidados com corrosão e vibração.",
    intro:
      "Perfis e tubos de aço cravados até a profundidade em que o solo oferece resistência. É uma solução versátil para locais de acesso difícil e para quando o comprimento precisa ser ajustado em campo. A Geoforte atende a partir de Salvador.",
    facts: [
      { term: "Material", value: "Perfis e tubos de aço", icon: Component },
      { term: "Execução", value: "Cravação por martelo", icon: Hammer },
      { term: "Controle", value: "Nega e repique em cada estaca", icon: Gauge },
      { term: "Comprimento", value: "Ajustado em campo, com emendas", icon: Ruler },
    ],
    cover: {
      src: "/images/obras/pocos-carmopolis.jpg",
      alt: "Estaca metálica tubular no bate-estacas, com marcações de comprimento ao longo do fuste",
      caption: "Poços Carmópolis",
      focus: "50% 38%",
    },
    steps: [
      {
        title: "Transporte em segmentos",
        text: "Os perfis ou tubos chegam ao local em peças, relativamente leves e fáceis de movimentar.",
      },
      {
        title: "Cravação",
        text: "A estaca é posicionada no equipamento e cravada por martelo.",
      },
      {
        title: "Emendas",
        text: "Quando é preciso mais comprimento, os segmentos são emendados, em geral por solda ou luvas.",
      },
      {
        title: "Controle",
        text: "A penetração por golpe (nega) e a deformação elástica (repique) indicam se a resistência esperada foi atingida.",
      },
      {
        title: "Arrasamento",
        text: "O topo é cortado na cota de projeto e ligado ao bloco de coroamento.",
      },
    ],
    when: [
      "Locais de acesso restrito.",
      "Comprimento de estaca incerto, com variações do solo.",
      "Reforço e obras sobre estruturas existentes.",
      "Camadas resistentes mais profundas.",
    ],
    care: [
      "Corrosão: o projeto considera o ambiente, com espessura de sacrifício ou proteção.",
      "A cravação por impacto transmite vibração e ruído ao entorno.",
      "Matacões e camadas muito duras podem desviar ou danificar a estaca.",
      "O custo do aço entra na comparação junto com prazo e logística.",
    ],
    delivers: [
      "Projeto executivo das fundações, a partir do projeto estrutural e da sondagem.",
      "ART no CREA referente ao projeto e à execução das estacas.",
      "Equipamento de cravação (bate-estacas) e equipe técnica.",
      "Fornecimento e descarga do material das estacas metálicas na obra.",
      "Máquina de solda e conjunto de oxicorte em campo.",
      "Talas de aço para as emendas e execução das emendas.",
      "Informe técnico dos serviços executados e das ocorrências de obra.",
    ],
    site: [
      "Área plana e desimpedida, com acesso livre para o equipamento.",
      "Sondagens que caracterizem o solo no local.",
      "Água e energia elétrica trifásica perto da frente de trabalho.",
      "Locação das estacas com referências de nível.",
      "Empresa de instrumentação para o ensaio dinâmico (PDA), quando previsto.",
      "Blocos de coroamento, arrasamento das estacas e vigas de fundação.",
    ],
    photos: [
      {
        src: "/images/obras/beach-class-jagauribe.jpg",
        alt: "Bate-estacas e perfis metálicos na frente de trabalho, com edifícios em construção ao fundo",
        caption: "Beach Class Jagauribe",
        note: "Obra de referência",
      },
      {
        src: "/images/obras/villaggio-jardins.jpg",
        alt: "Equipamentos com torre e perfis metálicos cravados na frente de trabalho",
        caption: "Villaggio Jardins",
        note: "Obra de referência",
      },
    ],
    faq: [
      {
        q: "Como se sabe que a estaca atingiu a resistência?",
        a: "Pelo controle de nega e repique durante a cravação. Em obras de maior porte, o controle é complementado por provas de carga.",
      },
      {
        q: "O aço corrói dentro do solo?",
        a: "Pode corroer, conforme o ambiente. Por isso o projeto prevê uma espessura adicional de sacrifício ou proteção superficial.",
      },
      {
        q: "A estaca metálica passa por obstruções?",
        a: "Ela consegue atravessar camadas resistentes, mas matacões podem desviar ou danificar a estaca. A sondagem orienta essa avaliação.",
      },
      {
        q: "Há vibração na execução?",
        a: "Sim, como em toda cravação por impacto. Perto de construções sensíveis, isso precisa ser avaliado.",
      },
      {
        q: "Como são feitas as emendas?",
        a: "Com talas de aço soldadas em campo. A equipe da Geoforte leva a máquina de solda e o conjunto de oxicorte para cortar e emendar os segmentos.",
      },
    ],
    posts: [
      "estacas-metalicas-quando-considerar",
      "prova-de-carga-em-estacas",
      "como-escolher-o-tipo-de-estaca",
    ],
  },
];

export const getServicePage = (slug: string) => servicePages.find((s) => s.slug === slug);
