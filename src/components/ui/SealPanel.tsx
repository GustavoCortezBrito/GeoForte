import Image from "next/image";
import { Check } from "lucide-react";
import { geoselos } from "@/lib/escopo";

/**
 * Selo GeoSelos: o reconhecimento de capacitação técnica e as modalidades
 * certificadas, como estão no certificado anexado às propostas da empresa.
 * `compact`: só a medalha, o título e a contagem de modalidades.
 */
export default function SealPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-x-10 gap-y-8 border-t-2 border-ink pt-8 sm:grid-cols-[auto_1fr]">
      <div className="flex items-start gap-5 sm:block">
        <Image
          src="/images/marcas/geoselos-medalha.png"
          alt="Medalha do selo GeoSelos de capacitação técnica em fundações e geotecnia"
          width={164}
          height={231}
          className="h-auto w-16 sm:w-24"
        />
      </div>
      <div>
        <p className="font-display font-bold text-[19px] leading-snug text-ink text-balance">
          Selo GeoSelos de capacitação técnica
        </p>
        <p className="mt-2 text-[15.5px] leading-relaxed text-ink-2 max-w-[60ch]">
          {geoselos.titulo},
          conferido à {geoselos.conferidoA}, empresa da marca Geoforte
          {compact ? `, em ${geoselos.modalidades.length} modalidades.` : ", nas modalidades:"}
        </p>
        {!compact && (
          <ul className="mt-5 grid gap-x-8 sm:grid-cols-2">
            {geoselos.modalidades.map((m) => (
              <li
                key={m}
                className="flex items-start gap-3 border-t border-rule py-3 text-[15px] leading-snug text-ink-2"
              >
                <Check size={16} strokeWidth={2.25} aria-hidden className="mt-0.5 shrink-0 text-brand-ink" />
                {m}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
