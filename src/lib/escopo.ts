import {
  Activity,
  ClipboardList,
  Compass,
  FileCheck2,
  FlaskConical,
  HardHat,
  HeartPulse,
  Box,
  Crosshair,
  LandPlot,
  Layers,
  Truck,
  UserRound,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

/**
 * Como a Geoforte trabalha, segundo os documentos da própria empresa:
 * - escopo das propostas comerciais GEO 2701A/25 (contenção em cortina de estacas,
 *   23/10/2026) e GEO 2993A/26 (fundações em hélice contínua e estacas metálicas,
 *   28/10/2026), cláusulas 2 (a cargo da contratada) e 3 (a cargo da contratante);
 * - certificado GeoSelos anexado à proposta GEO 2701A/25.
 * Só o que as duas propostas têm em comum entra como regra geral; o resto fica na
 * página do serviço a que se refere. A divisão exata é sempre a de cada proposta.
 */

export interface ScopeItem {
  title: string;
  text: string;
  icon?: LucideIcon;
}

/** O que fica com a Geoforte numa contratação de projeto e execução. */
export const geoforteAssume: ScopeItem[] = [
  {
    title: "Projeto executivo",
    text: "Dimensionamento e detalhamento das fundações ou das cortinas, a partir do projeto estrutural e da sondagem.",
    icon: Compass,
  },
  {
    title: "ART no CREA",
    text: "Anotação de Responsabilidade Técnica referente ao projeto e à execução.",
    icon: FileCheck2,
  },
  {
    title: "Equipamentos",
    text: "Mobilização, instalação, operação e remoção dos equipamentos, com plano de manutenção e livro de inspeção.",
    icon: Truck,
  },
  {
    title: "Equipe especializada",
    text: "Mão de obra para perfuração, cravação e concretagem, com ferramentas e EPIs.",
    icon: HardHat,
  },
  {
    title: "Controle tecnológico do concreto",
    text: "Ensaios do concreto usado nas estacas moldadas no local.",
    icon: FlaskConical,
  },
  {
    title: "Informe técnico",
    text: "Registro dos serviços executados e das ocorrências de obra com dados de interesse comum.",
    icon: ClipboardList,
  },
  {
    title: "Saúde e segurança",
    text: "Programas PGR e PCMSO, exames ocupacionais (ASO) e recolhimentos da equipe que trabalha na obra.",
    icon: HeartPulse,
  },
  {
    title: "Monitoramento",
    text: "Nas estacas hélice contínua, perfuratrizes com monitoramento eletrônico computadorizado de cada estaca.",
    icon: Activity,
  },
];

/** O que, em geral, fica a cargo da obra (contratante). */
export const obraAssume: ScopeItem[] = [
  {
    title: "Representante no canteiro",
    text: "Alguém da obra para acompanhar os serviços e manter a frente de trabalho liberada.",
    icon: UserRound,
  },
  {
    title: "Área de trabalho",
    text: "Terreno plano, desimpedido e com acesso livre para os equipamentos.",
    icon: LandPlot,
  },
  {
    title: "Sondagens",
    text: "Os perfis de sondagem necessários para caracterizar o solo no local da obra.",
    icon: Layers,
  },
  {
    title: "Água e energia",
    text: "Água e energia elétrica trifásica perto dos pontos de trabalho.",
    icon: Zap,
  },
  {
    title: "Locação",
    text: "Marcação das estacas ou das cortinas em campo, com referências de nível.",
    icon: Crosshair,
  },
  {
    title: "Bota-fora",
    text: "Destino do solo retirado nas escavações.",
    icon: Truck,
  },
  {
    title: "Coroamento",
    text: "Blocos ou vigas de coroamento e o arrasamento das estacas.",
    icon: Box,
  },
];

/** Itens de segurança e responsabilidade técnica, para a página da empresa. */
export const seguranca: ScopeItem[] = [
  geoforteAssume[1],
  geoforteAssume[6],
  { title: "EPIs e ferramentas", text: "Equipamentos de proteção individual e ferramentas fornecidos à equipe.", icon: HardHat },
  {
    title: "Manutenção dos equipamentos",
    text: "Plano de manutenção constante e livro de inspeção de cada equipamento.",
    icon: Wrench,
  },
];

/** Certificado GeoSelos anexado à proposta GEO 2701A/25 (sem data de validade impressa). */
export const geoselos = {
  titulo: "Selo de reconhecimento de capacitação técnica em engenharia de fundações especiais e geotecnia",
  conferidoA: "Geofor Obras de Fundações",
  modalidades: [
    "Fundações profundas por cravação de estacas metálicas",
    "Fundações por cravação de estacas pré-moldadas de concreto",
    "Fundações profundas por estacas escavadas mecanicamente",
    "Fundações profundas por estacas Franki",
    "Fundações profundas por estacas raiz",
    "Fundações profundas por estacas hélice contínua monitoradas",
    "Contenções em cortinas de estacas secantes",
  ],
};
