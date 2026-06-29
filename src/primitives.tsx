import { ChevronLeft } from "lucide-react";
import type { ReactNode, Ref } from "react";
import { useId } from "react";

import type { Locale } from "@/i18n/routing";

/**
 * Data usage donut. The magenta arc is the redesign's single "spark"; the ring
 * itself is decorative (aria-hidden) — the value + caption are read by screen
 * readers as real text inside it.
 */
export function UsageRing({
  value,
  caption,
  fraction,
}: {
  value: string;
  caption: string;
  fraction: number;
}) {
  const r = 54;
  const circumference = 2 * Math.PI * r;
  const arc = Math.max(0, Math.min(1, fraction)) * circumference;
  return (
    <div className="k-ring">
      <svg width="132" height="132" viewBox="0 0 132 132" aria-hidden="true">
        <circle cx="66" cy="66" r={r} fill="none" stroke="var(--k-pink-tint)" strokeWidth="12" />
        <circle
          cx="66"
          cy="66"
          r={r}
          fill="none"
          stroke="var(--k-magenta)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={`${arc} ${circumference}`}
          transform="rotate(-90 66 66)"
        />
      </svg>
      <span className="k-ring__label">
        <span className="k-ring__value">{value}</span>
        <span className="k-ring__caption">{caption}</span>
      </span>
    </div>
  );
}

export type NavItem = { key: string; label: string; icon: ReactNode; onClick?: () => void };

export function BottomNav({
  items,
  activeKey,
  label,
}: {
  items: NavItem[];
  activeKey: string;
  label: string;
}) {
  return (
    <nav className="k-bottomnav" aria-label={label}>
      {items.map((item) => {
        const active = item.key === activeKey;
        return (
          <button
            key={item.key}
            type="button"
            className="k-bottomnav__item"
            aria-current={active ? "page" : undefined}
            disabled={!active && !item.onClick}
            onClick={item.onClick}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/**
 * Koodo island primitives — mirror the Figma component set (StatusBar, app bar,
 * Button Primary/Secondary/Tertiary, Toggle, segmented control). Presentational;
 * always rendered inside the client flow components.
 */

function BatteryGlyph() {
  return (
    <svg width="24" height="12" viewBox="0 0 24 12" fill="none" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="20"
        height="11"
        rx="3"
        stroke="currentColor"
        strokeOpacity="0.4"
      />
      <rect x="2" y="2" width="16" height="8" rx="1.5" fill="currentColor" />
      <rect x="22" y="4" width="1.5" height="4" rx="0.75" fill="currentColor" fillOpacity="0.4" />
    </svg>
  );
}

export function KStatusBar() {
  return (
    <div className="k-statusbar" aria-hidden="true">
      <span>9:41</span>
      <span className="k-statusbar__glyphs">
        <span>5G</span>
        <BatteryGlyph />
      </span>
    </div>
  );
}

export function KAppBar({
  title,
  onBack,
  backLabel,
  titleRef,
}: {
  title: string;
  onBack?: () => void;
  backLabel: string;
  titleRef?: Ref<HTMLHeadingElement>;
}) {
  return (
    <div className="k-appbar">
      {onBack ? (
        <button type="button" className="k-appbar__back" onClick={onBack} aria-label={backLabel}>
          <ChevronLeft size={22} strokeWidth={2} aria-hidden="true" />
        </button>
      ) : null}
      <h3 className="k-appbar__title" ref={titleRef} tabIndex={-1}>
        {title}
      </h3>
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "tertiary";

export function KButton({
  children,
  onClick,
  variant = "primary",
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  return (
    <button type={type} className={`k-btn k-btn--${variant}`} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
}

/**
 * Accessible currency input for the pay-bill "Other amount" path. Currency glyph
 * sits before (en) or after (fr) the field per locale; the hint/error is wired
 * through aria-describedby, and aria-invalid flips on a validation error.
 */
export function KAmountInput({
  label,
  value,
  onChange,
  hint,
  error,
  locale,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  hint: string;
  error: string | null;
  locale: Locale;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  const glyph = (
    <span className="k-amountinput__glyph" aria-hidden="true">
      $
    </span>
  );
  return (
    <div className="k-amountinput">
      <label className="k-label" htmlFor={id}>
        {label}
      </label>
      <div className="k-amountinput__field">
        {locale === "fr" ? null : glyph}
        <input
          id={id}
          className="k-amountinput__input"
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder={locale === "fr" ? "0,00" : "0.00"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={error ? errId : hintId}
          aria-invalid={error ? true : undefined}
        />
        {locale === "fr" ? glyph : null}
      </div>
      {error ? (
        <span className="k-amountinput__error" id={errId} role="alert">
          {error}
        </span>
      ) : (
        <span className="k-label" id={hintId}>
          {hint}
        </span>
      )}
    </div>
  );
}

export function KToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="k-toggle"
      onClick={() => onChange(!checked)}
    >
      <span className="k-toggle__dot" aria-hidden="true" />
    </button>
  );
}

export type SegOption<T extends string> = { value: T; label: string };

export function KSegmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: SegOption<T>[];
  value: T;
  onChange: (next: T) => void;
  label: string;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: a segmented button group (aria-pressed toggles), not a form fieldset.
    <div className="k-seg" role="group" aria-label={label}>
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          className="k-seg__opt"
          aria-pressed={value === opt.value}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
