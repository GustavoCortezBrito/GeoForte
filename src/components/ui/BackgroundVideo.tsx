"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

// Mesma regra do vídeo da home: o vídeo só carrega em tela de desktop, sem
// "reduzir movimento" e sem "economia de dados". No resto (e no HTML do
// servidor), fica só o pôster, que é o primeiro quadro do vídeo.
const subscribe = (notify: () => void) => {
  const queries = [
    window.matchMedia("(min-width: 768px)"),
    window.matchMedia("(prefers-reduced-motion: reduce)"),
  ];
  queries.forEach((q) => q.addEventListener("change", notify));
  return () => queries.forEach((q) => q.removeEventListener("change", notify));
};
const canPlay = () => {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    ?.saveData;
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !saveData
  );
};

/**
 * Fundo de faixa com pôster (imagem principal, com prioridade de carga) e um
 * vídeo mudo em loop por cima, quando compensa. Decorativo: o vídeo não tem
 * áudio nem conteúdo que precise de alternativa além do `alt` do pôster.
 */
export default function BackgroundVideo({
  src,
  poster,
  alt,
  className = "",
}: {
  src: string;
  poster: string;
  alt: string;
  /** Classes de enquadramento (object-position) aplicadas ao pôster e ao vídeo. */
  className?: string;
}) {
  const [ok, setOk] = useState(true);
  const play = useSyncExternalStore(subscribe, canPlay, () => false);

  return (
    <>
      <Image
        src={poster}
        alt={alt}
        fill
        loading="eager"
        fetchPriority="high"
        sizes="100vw"
        className={`object-cover ${className}`}
      />
      {play && ok && (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          poster={poster}
          className={`absolute inset-0 h-full w-full object-cover ${className}`}
        >
          <source src={src} type="video/mp4" onError={() => setOk(false)} />
        </video>
      )}
    </>
  );
}
