import type { ComponentType, ReactNode } from "react";

/**
 * Ícones das técnicas no traço dos desenhos técnicos da marca: o terreno e o
 * equipamento em tinta (currentColor) e a estaca, o elemento que trabalha, em
 * laranja. Mesma interface dos ícones do lucide (size, strokeWidth, className),
 * para trocar um pelo outro sem mudar quem desenha.
 */
export interface TechIconProps {
  size?: number;
  strokeWidth?: number;
  className?: string;
  "aria-hidden"?: boolean | "true" | "false";
}

export type IconComponent = ComponentType<TechIconProps>;

const ACCENT = "var(--color-brand)";

function Frame({
  size = 24,
  strokeWidth = 1.5,
  className,
  children,
  ...rest
}: TechIconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="square"
      strokeLinejoin="miter"
      className={className}
      aria-hidden={rest["aria-hidden"] ?? true}
    >
      {children}
    </svg>
  );
}

/** Terreno: a linha do nível e a hachura do solo nas bordas, como nos cortes da marca. */
const Ground = ({ y = 9.5 }: { y?: number }) => (
  <>
    <path d={`M1 ${y}h22`} />
    <path
      d={`M1.5 ${y + 3}l2.2-2.2M4.8 ${y + 3}l2.2-2.2M17 ${y + 3}l2.2-2.2M20.3 ${y + 3}l2.2-2.2`}
      strokeWidth={1}
      opacity={0.5}
    />
  </>
);

/** Hélice contínua: o cabeçote no mastro e o trado com as pás entrando no solo. */
export const HeliceIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M12 1v3.5" />
    <path d="M9 4.5h6v3.5H9z" />
    <Ground />
    <g stroke={ACCENT}>
      <path d="M12 8v14.5" />
      <path d="M7.5 11.2l9 2.1M7.5 14.6l9 2.1M7.5 18l9 2.1" />
    </g>
  </Frame>
);

/** Estaca escavada: a camisa metálica no topo e o fuste largo, com a armadura. */
export const EscavadaIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M6.5 5.5h11v6M6.5 5.5v6" />
    <Ground />
    <path d="M7.5 9.5v13h9v-13" stroke={ACCENT} />
    <path d="M7.5 22.5h9" stroke={ACCENT} />
    <path d="M10.5 11.5v9M13.5 11.5v9" strokeWidth={1} opacity={0.6} />
  </Frame>
);

/** Franki: o pilão no tubo e o fuste com a base alargada (o bulbo) na ponta. */
export const FrankiIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M9.5 1h5v4.5h-5z" />
    <path d="M10.5 5.5v4M13.5 5.5v4" />
    <Ground />
    <g stroke={ACCENT}>
      <path d="M10.5 9.5v6.5M13.5 9.5v6.5" />
      <path d="M10.5 16c-3.3.4-5 2.1-5 3.6 0 1.7 2.9 2.9 6.5 2.9s6.5-1.2 6.5-2.9c0-1.5-1.7-3.2-5-3.6" />
    </g>
  </Frame>
);

/** Estaca metálica: o perfil em I (a seção) acima e o perfil cravado no solo. */
export const MetalicaIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M8 1.5h8M8 6.5h8M12 1.5v5" />
    <Ground />
    <g stroke={ACCENT}>
      <path d="M9.5 8v14.5M14.5 8v14.5" />
      <path d="M9.5 22.5h5M12 8v14.5" strokeWidth={1} />
    </g>
  </Frame>
);

/** Pré-moldada: o capacete do bate-estacas e os segmentos de concreto emendados, com a ponta. */
export const PreMoldadaIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M8.5 1h7v3.5h-7z" />
    <path d="M9.5 4.5v2.5h5V4.5" />
    <Ground />
    <g stroke={ACCENT}>
      <path d="M9.5 7h5v12.5L12 23l-2.5-3.5z" />
      <path d="M9.5 14h5" />
    </g>
  </Frame>
);

/** Melhoramento do solo: a ponta vibratória e as colunas tratadas nas camadas do terreno. */
export const MelhoramentoIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M12 1v4.5M9.8 3.6L12 5.8l2.2-2.2" />
    <Ground y={8} />
    <path d="M1 16h3M20 16h3" strokeWidth={1} opacity={0.5} />
    <g stroke={ACCENT}>
      <path d="M5.5 10.5h2.5v9.5H5.5zM10.75 10.5h2.5v12h-2.5zM16 10.5h2.5v9.5H16z" />
    </g>
  </Frame>
);

/** Estruturas pré-fabricadas: o pórtico de pilares e viga, com a cobertura. */
export const PreFabricadaIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M1.5 22h21" />
    <path d="M2.5 9.5L12 3l9.5 6.5" />
    <path d="M5.5 9.5V22M18.5 9.5V22" />
    <g stroke={ACCENT}>
      <path d="M4 10.5h16" />
      <path d="M5.5 13.5l2-3M18.5 13.5l-2-3" strokeWidth={1} />
    </g>
  </Frame>
);

/** Projeto: a folha de desenho com o terreno, a estaca e a cota de profundidade. */
export const ProjetoIcon = (p: TechIconProps) => (
  <Frame {...p}>
    <path d="M2.5 2h19v20h-19z" />
    <path d="M5 8h10" strokeWidth={1.2} />
    <path d="M5.5 10.2l1.4-1.4M8.3 10.2l1.4-1.4" strokeWidth={1} opacity={0.5} />
    <path d="M11.5 8v9.5l-1.2 1.8M11.5 17.5l1.2 1.8" stroke={ACCENT} />
    <path d="M18 8v11M17 9.4l1-1.4 1 1.4M17 17.6l1 1.4 1-1.4" strokeWidth={1.1} />
  </Frame>
);
