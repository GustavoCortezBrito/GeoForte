"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { navLinks, serviceNav } from "@/lib/data";
import GeoforteLogo from "@/components/ui/GeoforteLogo";
import ThemeToggle from "@/components/ui/ThemeToggle";

const navItem =
  "relative text-ink-2 hover:text-ink font-display font-medium text-[13px] transition-colors py-1 group";

/**
 * "Serviços" com as páginas próprias de cada serviço. Padrão de divulgação
 * (botão + lista de links, sem role="menu"): abre ao passar o mouse ou ao
 * clicar, fecha com Esc, ao clicar fora ou ao trocar de página.
 */
function ServicesMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  // Aberto pelo mouse ao passar: o clique que vem em seguida não deve fechá-lo.
  const byHover = useRef(false);
  const current = pathname === "/servicos" || serviceNav.some((s) => s.href === pathname);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        byHover.current = false;
        setOpen(false);
        button.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) {
        byHover.current = false;
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    if (!open) byHover.current = true;
    setOpen(true);
  };
  const hide = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => {
      byHover.current = false;
      setOpen(false);
    }, 160);
  };
  const toggle = () => {
    if (byHover.current) {
      byHover.current = false;
      return;
    }
    setOpen((o) => !o);
  };

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide()}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="submenu-servicos"
        className={`${navItem} inline-flex items-center gap-1 ${current ? "text-ink" : ""}`}
      >
        Serviços
        <ChevronDown
          size={14}
          aria-hidden
          className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
        <span
          aria-hidden
          className={`absolute -bottom-0.5 left-0 h-[2px] bg-brand transition-[width] duration-300 ${
            open || current ? "w-full" : "w-0 group-hover:w-full"
          }`}
        />
      </button>

      <div
        id="submenu-servicos"
        hidden={!open}
        className="absolute left-1/2 top-full -translate-x-1/2 pt-4"
      >
        <div className="w-[22rem] border border-rule-strong bg-card shadow-[0_30px_60px_-24px_rgba(0,0,0,0.35)]">
          <div className="rule-driven" aria-hidden />
          <Link
            href="/servicos"
            onClick={() => setOpen(false)}
            aria-current={pathname === "/servicos" ? "page" : undefined}
            className="group/item flex items-center justify-between gap-3 border-b border-rule bg-canvas-sunk px-5 py-4 transition-colors hover:bg-canvas"
          >
            <span>
              <span className="block font-display font-bold text-[14.5px] text-ink group-hover/item:text-brand-ink">
                Todos os serviços
              </span>
              <span className="mt-0.5 block text-[13px] leading-snug text-ink-3">
                As 7 soluções, do projeto à execução
              </span>
            </span>
            <ArrowRight
              size={15}
              aria-hidden
              className="shrink-0 text-ink-3 transition-[color,transform] group-hover/item:translate-x-0.5 group-hover/item:text-brand-ink"
            />
          </Link>
          <ul className="px-2 py-2">
            {serviceNav.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  onClick={() => setOpen(false)}
                  aria-current={s.href === pathname ? "page" : undefined}
                  className="group/item block px-3 py-3 transition-colors hover:bg-canvas-sunk"
                >
                  <span className="flex items-center justify-between gap-3 font-display font-bold text-[14.5px] text-ink group-hover/item:text-brand-ink">
                    {s.label}
                    <ArrowRight
                      size={15}
                      aria-hidden
                      className="shrink-0 text-ink-3 transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-brand-ink"
                    />
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-ink-3">{s.note}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  // O modo "sobre o hero" (transparente, texto claro) só existe na home,
  // onde o topo é o próprio hero escuro. Nas demais páginas o topo é claro,
  // então a barra já nasce sólida.
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Sobre o hero a barra é escura e transparente; ao rolar vira papel.
  const overHero = isHome && !scrolled && !open;

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed top-0 left-0 right-0 h-[2px] bg-brand z-[60] origin-left"
        style={{ scaleX }}
      />

      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          overHero
            ? "on-graphite"
            : "bg-canvas/95 backdrop-blur-md border-b border-rule"
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 flex items-center justify-between h-18">
          {/* Texto escondido em vez de aria-label, para os robôs de busca também lerem
              o nome do link. O SVG já se chama "Geoforte Fundações", então o link
              fica "Geoforte Fundações página inicial". */}
          <Link href="/#inicio" className="py-2">
            <GeoforteLogo variant="lockup" size={42} />
            <span className="sr-only">página inicial</span>
          </Link>

          <div className="hidden xl:flex items-center gap-7">
            {navLinks.slice(1).map((l) =>
              l.href === "/#servicos" ? (
                <ServicesMenu key={l.href} pathname={pathname} />
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={pathname === l.href || pathname.startsWith(`${l.href}/`) ? "page" : undefined}
                  className={`${navItem} aria-[current=page]:text-ink`}
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-brand group-hover:w-full group-aria-[current=page]:w-full transition-[width] duration-300" />
                </Link>
              ),
            )}
            <Link
              href={isHome ? "/#contato" : "/contato"}
              className="ml-1 px-5 py-2.5 text-[13px] font-display font-bold bg-brand hover:bg-brand-deep text-graphite transition-colors"
            >
              Solicitar diagnóstico técnico
            </Link>
            <span className="w-px h-5 bg-rule-strong" aria-hidden />
            <ThemeToggle className="-mx-1.5" />
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden text-ink p-2 -mr-2"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="xl:hidden border-t border-rule bg-canvas overflow-hidden"
            >
              <div className="px-5 py-3 max-h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain">
                {navLinks.map((l) => (
                  <div key={l.href} className="border-b border-rule">
                    <Link
                      href={l.href === "/#servicos" ? "/servicos" : l.href}
                      onClick={() => setOpen(false)}
                      className="block py-3 text-ink font-display font-medium text-[15px]"
                    >
                      {l.label}
                    </Link>
                    {/* As páginas próprias de serviço, logo abaixo de "Serviços" */}
                    {l.href === "/#servicos" && (
                      <ul className="-mt-1 mb-3 ml-1 border-l-2 border-rule">
                        {serviceNav.map((s) => (
                          <li key={s.href}>
                            <Link
                              href={s.href}
                              onClick={() => setOpen(false)}
                              aria-current={s.href === pathname ? "page" : undefined}
                              className="-ml-[2px] block border-l-2 border-transparent py-2 pl-4 font-display text-[14px] text-ink-2 hover:border-brand hover:text-ink aria-[current=page]:border-brand aria-[current=page]:text-ink"
                            >
                              {s.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
                <Link
                  href={isHome ? "/#contato" : "/contato"}
                  onClick={() => setOpen(false)}
                  className="block mt-4 mb-2 py-3.5 text-center text-sm font-display font-bold bg-brand text-graphite"
                >
                  Solicitar diagnóstico técnico
                </Link>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-ink-3 text-xs font-display font-medium">Tema do site</span>
                  <ThemeToggle />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
