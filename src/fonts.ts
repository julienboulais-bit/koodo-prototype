import { Inter, Space_Grotesk } from "next/font/google";

/**
 * Fonts for the Koodo case-study island ONLY. Space Grotesk (display, Medium —
 * the Figma redesign uses Medium since the family ships no SemiBold) + Inter
 * (body). Exposed as CSS-variable classNames applied on the KoodoCanvas wrapper,
 * so they never touch the portfolio's own type system.
 */
export const koodoDisplay = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-koodo-display",
  display: "swap",
});

export const koodoBody = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-koodo-body",
  display: "swap",
});

export const koodoFontVars = `${koodoDisplay.variable} ${koodoBody.variable}`;
