"use client";

import { useState } from "react";

import { parseCents, TOTAL_CENTS } from "./money";
import type { KoodoStrings } from "./strings";

/**
 * Shared pay-amount state for the bill flow: full balance vs. a typed partial
 * amount, with validation (must be > $0 and ≤ the balance). Used by both the
 * standalone PayBillFlow and the connected KoodoApp so the two stay in sync.
 */
export function usePayAmount(t: KoodoStrings) {
  const [amountMode, setAmountMode] = useState<"full" | "other">("full");
  const [customInput, setCustomInput] = useState("");

  const customCents = parseCents(customInput);
  const paidCents = amountMode === "full" ? TOTAL_CENTS : customCents;

  let amountError: string | null = null;
  if (amountMode === "other") {
    if (Number.isNaN(customCents) || customCents <= 0) amountError = t.review.errorMin;
    else if (customCents > TOTAL_CENTS) amountError = t.review.errorMax;
  }
  const canPay = amountError === null && paidCents > 0;

  const reset = () => {
    setAmountMode("full");
    setCustomInput("");
  };

  return {
    amountMode,
    setAmountMode,
    customInput,
    setCustomInput,
    paidCents,
    amountError,
    canPay,
    reset,
  };
}
