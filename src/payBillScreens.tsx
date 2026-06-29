import { Check, CreditCard } from "lucide-react";
import type { Ref } from "react";

import type { Locale } from "@/i18n/routing";
import { formatCAD, TOTAL_CENTS } from "./money";
import { KAmountInput, KAppBar, KButton, KSegmented, KToggle } from "./primitives";
import type { KoodoStrings } from "./strings";

/** The flagship Pay-bill flow, screen by screen. All copy comes from strings.ts. */

function CardRow({ card, change }: { card: string; change: string }) {
  return (
    <div className="k-row">
      <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
        <CreditCard size={20} strokeWidth={1.75} aria-hidden="true" />
        <span className="k-body">{card}</span>
      </span>
      <button type="button" className="k-link">
        {change}
      </button>
    </div>
  );
}

export function BillScreen({
  t,
  onReview,
  onBack,
  titleRef,
}: {
  t: KoodoStrings;
  onReview: () => void;
  onBack?: () => void;
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const b = t.bill;
  return (
    <div className="k-screen k-screen--clay k-screen-enter">
      <KAppBar title={b.title} onBack={onBack} backLabel={t.chrome.back} titleRef={titleRef} />
      <div className="k-content">
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <span className="k-label">{b.statement}</span>
          <span className="k-amount">{b.amount}</span>
          <span className="k-pill">{b.due}</span>
        </div>

        <div className="k-group">
          <span className="k-h">{b.breakdownHeading}</span>
          {b.items.map((item) => (
            <div className="k-row" key={item.label}>
              <span className="k-body k-muted">{item.label}</span>
              <span className="k-body k-strong">{item.amount}</span>
            </div>
          ))}
          <div className="k-row">
            <span className="k-body k-muted">{b.credit.label}</span>
            <span className="k-body k-strong" style={{ color: "var(--k-green-deep)" }}>
              {b.credit.amount}
            </span>
          </div>
          <div className="k-row">
            <span className="k-body k-muted">{b.taxes.label}</span>
            <span className="k-body k-strong">{b.taxes.amount}</span>
          </div>
          <hr className="k-divider" />
          <div className="k-row">
            <span className="k-h">{b.totalLabel}</span>
            <span className="k-display" style={{ fontSize: 22 }}>
              {b.totalAmount}
            </span>
          </div>
        </div>

        <div className="k-group">
          <span className="k-label">{b.payingWith}</span>
          <CardRow card={b.card} change={b.change} />
        </div>
      </div>
      <div className="k-footer">
        <KButton variant="primary" onClick={onReview}>
          {b.cta}
        </KButton>
      </div>
    </div>
  );
}

export function ReviewScreen({
  t,
  locale,
  onBack,
  onPay,
  autopay,
  setAutopay,
  amountMode,
  setAmountMode,
  customInput,
  setCustomInput,
  paidCents,
  amountError,
  canPay,
  titleRef,
}: {
  t: KoodoStrings;
  locale: Locale;
  onBack: () => void;
  onPay: () => void;
  autopay: boolean;
  setAutopay: (v: boolean) => void;
  amountMode: "full" | "other";
  setAmountMode: (v: "full" | "other") => void;
  customInput: string;
  setCustomInput: (v: string) => void;
  paidCents: number;
  amountError: string | null;
  canPay: boolean;
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const r = t.review;
  const payLabel = canPay ? `${r.payVerb} ${formatCAD(paidCents, locale)}` : r.payVerb;
  return (
    <div className="k-screen k-screen--clay k-screen-enter">
      <KAppBar title={r.title} onBack={onBack} backLabel={t.chrome.back} titleRef={titleRef} />
      <div className="k-content">
        <div className="k-group">
          <span className="k-label">{r.amountLabel}</span>
          <KSegmented
            label={r.amountLabel}
            value={amountMode}
            onChange={setAmountMode}
            options={[
              { value: "full", label: r.fullBalance },
              { value: "other", label: r.otherAmount },
            ]}
          />
          {amountMode === "full" ? (
            <span className="k-amount">{formatCAD(TOTAL_CENTS, locale)}</span>
          ) : (
            <KAmountInput
              label={r.customLabel}
              value={customInput}
              onChange={setCustomInput}
              hint={`${r.upTo} ${formatCAD(TOTAL_CENTS, locale)}`}
              error={amountError}
              locale={locale}
            />
          )}
        </div>

        <div className="k-group">
          <span className="k-label">{r.methodLabel}</span>
          <CardRow card={r.card} change={r.change} />
        </div>

        <div className="k-group">
          <div className="k-row">
            <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span className="k-h">{r.autopayTitle}</span>
              <span className="k-label">{r.autopaySub}</span>
            </span>
            <KToggle checked={autopay} onChange={setAutopay} label={r.autopayTitle} />
          </div>
        </div>
      </div>
      <div className="k-footer">
        <KButton variant="primary" onClick={onPay} disabled={!canPay}>
          {payLabel}
        </KButton>
      </div>
    </div>
  );
}

export function ConfirmationScreen({
  t,
  locale,
  paidCents,
  onDone,
  titleRef,
}: {
  t: KoodoStrings;
  locale: Locale;
  paidCents: number;
  onDone: () => void;
  titleRef: Ref<HTMLHeadingElement>;
}) {
  const c = t.confirm;
  const paid = formatCAD(paidCents, locale);
  const newBalance = formatCAD(Math.max(0, TOTAL_CENTS - paidCents), locale);
  return (
    <div className="k-screen k-screen--clay k-screen-enter">
      <div className="k-content k-content--center">
        <div className="k-check">
          <Check size={52} strokeWidth={2.5} aria-hidden="true" />
        </div>
        <h3 className="k-display" ref={titleRef} tabIndex={-1} style={{ fontSize: 26 }}>
          {c.title}
        </h3>
        <p className="k-body k-muted" style={{ marginTop: 10 }}>
          {`${paid} ${c.paidWord} · ${c.newBalanceLabel} ${newBalance}`}
        </p>

        <div className="k-group" style={{ marginTop: 28, textAlign: "left" }}>
          <div className="k-row">
            <span className="k-body k-muted">{c.confirmationLabel}</span>
            <span className="k-body k-strong">{c.confirmationNo}</span>
          </div>
          <div className="k-row">
            <span className="k-body k-muted">{c.dateLabel}</span>
            <span className="k-body k-strong">{c.date}</span>
          </div>
          <div className="k-row">
            <span className="k-body k-muted">{c.methodLabel}</span>
            <span className="k-body k-strong">{c.card}</span>
          </div>
          <hr className="k-divider" />
          <div className="k-row">
            <span className="k-h">{c.newBalanceLabel}</span>
            <span className="k-body k-strong">{newBalance}</span>
          </div>
        </div>
      </div>
      <div className="k-footer">
        <div className="k-footer__stack">
          <KButton variant="primary" onClick={onDone}>
            {c.done}
          </KButton>
          <KButton variant="tertiary">{c.viewReceipt}</KButton>
        </div>
      </div>
    </div>
  );
}
