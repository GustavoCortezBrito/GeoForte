"use client";

import { openConsentPanel } from "@/lib/consent";

/** Reabre o aviso de cookies: retirar o consentimento é tão fácil quanto dar. */
export default function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentPanel} className={`cursor-pointer ${className}`}>
      Preferências de cookies
    </button>
  );
}
