import type { Locale } from "@/i18n/routing";

/**
 * Money helpers for the Koodo pay-bill flow. Amounts are held in integer cents
 * to avoid float drift, and rendered with the locale's own currency convention
 * (en-CA "$56.78", fr-CA "56,78 $").
 */

/** Canonical bill total, in cents. Matches the breakdown in strings.ts (`bill`). */
export const TOTAL_CENTS = 5678;

export function formatCAD(cents: number, locale: Locale): string {
  return new Intl.NumberFormat(locale === "fr" ? "fr-CA" : "en-CA", {
    style: "currency",
    currency: "CAD",
  }).format(cents / 100);
}

/** Parse a free-typed amount ("30", "30.50", "30,50") into integer cents, or NaN. */
export function parseCents(input: string): number {
  const cleaned = input.replace(/[^\d.,]/g, "").replace(",", ".");
  if (cleaned === "") return Number.NaN;
  const value = Number.parseFloat(cleaned);
  if (!Number.isFinite(value)) return Number.NaN;
  return Math.round(value * 100);
}
