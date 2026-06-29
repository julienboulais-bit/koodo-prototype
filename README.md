# Koodo prototype — coded UI

A working, accessible, bilingual bill-payment prototype, built in React + TypeScript. This is the real interface, not a Figma click-through.

**Live demo:** https://julienboulais.com/lab/koodo
**Case study:** https://julienboulais.com/work/koodo

It's a concept redesign of Koodo's discontinued account-and-bill-payment app. The flow is bill → review → confirm, with paying a partial amount as a first-class path: choose "Other amount," type a figure, and the input validates it against the balance and carries the real number through to an accurate remaining balance on the receipt.

## What's here

The source is the self-contained "Koodo island" extracted from my portfolio site, where it runs live inside an otherwise unrelated design system without any style leaking in or out.

- `src/PayBillFlow.tsx`, `src/payBillScreens.tsx` — the bill → review → confirm flow
- `src/usePayAmount.ts`, `src/money.ts` — the partial-payment state and locale-aware currency formatting (en-CA / fr-CA via `Intl.NumberFormat`)
- `src/primitives.tsx` — accessible building blocks (a labelled amount input with `aria-describedby` / `aria-invalid` / `role="alert"`, buttons with disabled states)
- `src/homeScreen.tsx`, `src/KoodoApp.tsx` — the home dashboard and app shell
- `src/strings.ts` — every string in English and Canadian French
- `src/koodo.css` — scoped tokens and styles (a design system nested inside another)

## Notes

- Fully bilingual (EN / FR), switched by a single locale prop.
- Built for accessibility: labelled inputs, live validation announced to screen readers, no colour-only state, keyboard-navigable. Verified axe-0 in the portfolio.
- Designed and built end to end by Julien Boulais, with AI in the loop. The source is shared here for review; the running version lives at the demo link above.
