"use client";

import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/i18n/routing";
import { HomeScreen } from "./homeScreen";
import { KoodoCanvas } from "./KoodoCanvas";
import { BillScreen, ConfirmationScreen, ReviewScreen } from "./payBillScreens";
import { koodoStrings } from "./strings";
import { usePayAmount } from "./usePayAmount";

type Route = "home" | "bill" | "review" | "confirm";

/**
 * The connected Koodo prototype: the Home dashboard is the entry, and the Pay
 * button / Bill tab push into the bill → review → confirm flow, which returns
 * home on completion. One KoodoCanvas; focus moves to each screen's title on
 * route change so keyboard + screen-reader users are carried through. Reuses the
 * presentational screens — the standalone PayBillFlow is unaffected.
 */
export function KoodoApp({
  maxScale = 1,
  initialRoute = "home",
}: {
  maxScale?: number;
  initialRoute?: Route;
}) {
  const locale = useLocale() as Locale;
  const t = koodoStrings(locale);

  const [route, setRoute] = useState<Route>(initialRoute);
  const [autopay, setAutopay] = useState(false);
  const amount = usePayAmount(t);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run on route change to move focus to the new screen.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    titleRef.current?.focus();
  }, [route]);

  const goHome = () => {
    setRoute("home");
    setAutopay(false);
    amount.reset();
  };

  const label = locale === "fr" ? "Koodo — prototype interactif" : "Koodo — interactive prototype";

  return (
    <KoodoCanvas label={label} maxScale={maxScale}>
      {route === "home" ? (
        <HomeScreen
          t={t}
          titleRef={titleRef}
          onPay={() => setRoute("bill")}
          onOpenBill={() => setRoute("bill")}
        />
      ) : null}
      {route === "bill" ? (
        <BillScreen t={t} titleRef={titleRef} onBack={goHome} onReview={() => setRoute("review")} />
      ) : null}
      {route === "review" ? (
        <ReviewScreen
          t={t}
          locale={locale}
          titleRef={titleRef}
          onBack={() => setRoute("bill")}
          onPay={() => {
            if (amount.canPay) setRoute("confirm");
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
      {route === "confirm" ? (
        <ConfirmationScreen
          t={t}
          locale={locale}
          paidCents={amount.paidCents}
          titleRef={titleRef}
          onDone={goHome}
        />
      ) : null}
    </KoodoCanvas>
  );
}
