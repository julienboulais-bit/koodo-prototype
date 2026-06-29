"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/i18n/routing";
import { KoodoCanvas } from "./KoodoCanvas";
import { BillScreen, ConfirmationScreen, ReviewScreen } from "./payBillScreens";
import { koodoStrings } from "./strings";
import { usePayAmount } from "./usePayAmount";

type Step = "bill" | "review" | "confirm";

/**
 * Interactive flagship flow: bill → review → confirm. Follows the site locale
 * (useLocale), and on each step change moves focus to the new screen's title so
 * keyboard + screen-reader users are carried through the flow. The entrance
 * animation is gated on prefers-reduced-motion in koodo.css.
 */
export function PayBillFlow({ maxScale = 1 }: { maxScale?: number }) {
  const locale = useLocale() as Locale;
  const t = koodoStrings(locale);

  const [step, setStep] = useState<Step>("bill");
  const [autopay, setAutopay] = useState(false);
  const amount = usePayAmount(t);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run on step change to move focus to the new screen.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    titleRef.current?.focus();
  }, [step]);

  const restart = () => {
    setStep("bill");
    setAutopay(false);
    amount.reset();
  };

  const label = locale === "fr" ? "Koodo démo paiement" : "Koodo pay-bill demo";

  return (
    <KoodoCanvas label={label} maxScale={maxScale}>
      {step === "bill" ? (
        <BillScreen t={t} titleRef={titleRef} onReview={() => setStep("review")} />
      ) : null}
      {step === "review" ? (
        <ReviewScreen
          t={t}
          locale={locale}
          titleRef={titleRef}
          onBack={() => setStep("bill")}
          onPay={() => {
            if (amount.canPay) setStep("confirm");
          }}
          autopay={autopay}
          setAutopay={setAutopay}
          amountMode={amount.amountMode}
          setAmountMode={amount.setAmountMode}
          customInput={amount.customInput}
          setCustomInput={amount.setCustomInput}
          paidCents={amount.paidCents}
          amountError={amount.amountError}
          canPay={amount.canPay}
        />
      ) : null}
      {step === "confirm" ? (
        <ConfirmationScreen
          t={t}
          locale={locale}
          paidCents={amount.paidCents}
          titleRef={titleRef}
          onDone={restart}
        />
      ) : null}
    </KoodoCanvas>
  );
}
