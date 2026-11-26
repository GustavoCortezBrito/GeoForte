"use client";

import { useSyncExternalStore } from "react";

/**
 * Escolha do visitante sobre os cookies de análise (LGPD). Guardada no próprio
 * navegador; nada de análise carrega enquanto não for "granted".
 * "pending" é o valor no servidor, antes de saber a escolha; "unset", ninguém
 * escolheu ainda.
 */
export type Consent = "pending" | "unset" | "granted" | "denied";

const STORAGE_KEY = "geoforte-consent";
const CHANGE_EVENT = "geoforte-consent-change";

// Reserva para quando o armazenamento está bloqueado: vale só nesta visita.
let memory: "granted" | "denied" | null = null;
let panelOpen = false;

function read(): Consent {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    // Modo privado ou storage bloqueado.
  }
  return memory ?? "unset";
}

function subscribe(notify: () => void) {
  window.addEventListener(CHANGE_EVENT, notify);
  window.addEventListener("storage", notify);
  return () => {
    window.removeEventListener(CHANGE_EVENT, notify);
    window.removeEventListener("storage", notify);
  };
}

export function setConsent(choice: "granted" | "denied") {
  memory = choice;
  panelOpen = false;
  try {
    localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Sem armazenamento, a escolha não persiste entre visitas.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** Reabre o aviso para o visitante rever a escolha. */
export function openConsentPanel() {
  panelOpen = true;
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useConsent(): Consent {
  return useSyncExternalStore(subscribe, read, () => "pending");
}

export function useConsentPanel(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => panelOpen,
    () => false,
  );
}
