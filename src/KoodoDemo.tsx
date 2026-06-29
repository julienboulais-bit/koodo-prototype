import type { ComponentType } from "react";

import { KoodoApp } from "./KoodoApp";
import { PayBillFlow } from "./PayBillFlow";

type FlowKey = "pay" | "home";
type FlowProps = { maxScale?: number };

const FLOWS: Record<FlowKey, ComponentType<FlowProps>> = {
  pay: PayBillFlow,
  // The Home dashboard is the connected app entry: its Pay button / Bill tab
  // push into the pay flow, so the inline demo is fully tappable.
  home: KoodoApp,
};

/**
 * MDX entry point for the inline Koodo demos. Drop `<KoodoDemo flow="pay" />`
 * or `<KoodoDemo flow="home" />` into a case-study .mdx body. The Plan/Tab flow
 * lands here as it's built.
 */
export function KoodoDemo({ flow = "pay", maxScale }: { flow?: FlowKey; maxScale?: number }) {
  const Flow = FLOWS[flow] ?? PayBillFlow;
  return (
    <div style={{ margin: "2.5rem 0" }}>
      <Flow maxScale={maxScale} />
    </div>
  );
}
