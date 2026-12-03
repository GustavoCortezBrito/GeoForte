import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";
import Motion from "@/components/ui/Motion";
import Analytics from "@/components/analytics/Analytics";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { SITE_URL } from "@/lib/site";

/** Títulos e números — Space Grotesk (máx. 700). */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

/** Texto corrido — Manrope. */
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Título e descrição da home: o serviço e a cidade logo no começo (quem busca
  // "fundações em Salvador" os vê no resultado) e nenhum número que ainda não
  // foi confirmado pela empresa. O nome "Geoforte Fundações" vem primeiro.
  title: {
    default: "Geoforte Fundações: fundações profundas em Salvador",
    template: "%s | Geoforte",
  },
  description:
    "Fundações profundas e contenções em Salvador, do projeto à execução: hélice contínua, estacas metálicas e cortina de estacas. Peça um diagnóstico técnico.",
  applicationName: "Geoforte Fundações",
  keywords: [
    "fundações profundas",
    "estacas hélice contínua",
    "fundações Salvador",
    "Geoforte",
    "engenharia geotécnica",
  ],
  openGraph: {
    title: "Geoforte Fundações: fundações profundas em Salvador",
    description:
      "Solução completa em fundações profundas e contenções, do projeto à execução. Peça um diagnóstico técnico.",
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Geoforte Fundações",
  },
  twitter: {
    card: "summary_large_image",
    title: "Geoforte Fundações: fundações profundas em Salvador",
    description:
      "Solução completa em fundações profundas e contenções, do projeto à execução. Peça um diagnóstico técnico.",
  },
};

export const viewport: Viewport = {
  themeColor: "#22252a",
  colorScheme: "light",
};

// Aplica o tema salvo antes da primeira pintura, para não piscar claro→escuro
// na carga da página. O padrão da marca é claro; o escuro só entra se o
// visitante já escolheu isso antes (ThemeToggle grava em localStorage).
const THEME_INIT_SCRIPT = `
  try {
    if (localStorage.getItem("geoforte-theme") === "dark") {
      document.documentElement.dataset.theme = "dark";
    }
  } catch (e) {}
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${manrope.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-canvas text-ink font-body">
        <Motion>{children}</Motion>
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
