import {
  Bell,
  ChartColumn,
  ChevronRight,
  FileText,
  Grid2x2,
  House,
  ShoppingBag,
} from "lucide-react";
import type { Ref } from "react";

import { BottomNav, KButton, type NavItem, UsageRing } from "./primitives";
import type { KoodoStrings } from "./strings";

/**
 * The redesign's thesis screen: glanceable usage above everything. Sage
 * "your-service" background; magenta is reserved for the usage-ring arc and the
 * active nav item, green is the action colour (Pay). Presentational — the
 * containing flow owns navigation + focus.
 */

const DATA_FRACTION = 8.8 / 15;
const TAB_FRACTION = 240 / 360;

export function HomeScreen({
  t,
  titleRef,
  onPay,
  onOpenBill,
}: {
  t: KoodoStrings;
  titleRef: Ref<HTMLHeadingElement>;
  onPay?: () => void;
  onOpenBill?: () => void;
}) {
  const h = t.home;
  const icon = { size: 22, strokeWidth: 1.75, "aria-hidden": true } as const;

  const navItems: NavItem[] = [
    { key: "home", label: h.nav.home, icon: <House {...icon} /> },
    { key: "usage", label: h.nav.usage, icon: <ChartColumn {...icon} /> },
    { key: "bill", label: h.nav.bill, icon: <FileText {...icon} />, onClick: onOpenBill },
    { key: "shop", label: h.nav.shop, icon: <ShoppingBag {...icon} /> },
    { key: "more", label: h.nav.more, icon: <Grid2x2 {...icon} /> },
  ];

  return (
    <div className="k-screen k-screen--sage k-screen-enter">
      <header className="k-home-header">
        <div>
          <h3 className="k-home-header__greeting" ref={titleRef} tabIndex={-1}>
            {h.greeting}
          </h3>
          <p className="k-home-header__sub">{h.planSubtitle}</p>
        </div>
        <div className="k-home-header__actions">
          <button type="button" className="k-iconbtn" aria-label={h.notifications}>
            <Bell size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <span className="k-avatar" aria-hidden="true">
            JB
          </span>
        </div>
      </header>

      <div className="k-content">
        <div className="k-group">
          <div className="k-row">
            <span className="k-h">{h.usageTitle}</span>
            <span className="k-label">{h.renews}</span>
          </div>
          <div className="k-usage">
            <UsageRing value={h.dataValue} caption={h.dataCaption} fraction={DATA_FRACTION} />
            <div className="k-usage__list">
              <div className="k-usage__item">
                <span className="k-dot" />
                <span style={{ display: "flex", flexDirection: "column" }}>
                  <span className="k-usage__val">{h.talk.value}</span>
                  <span className="k-usage__sub">{h.talk.label}</span>
                </span>
              </div>
              <div className="k-usage__item">
                <span className="k-dot" />
                <span style={{ display: "flex", flexDirection: "column" }}>
                  <span className="k-usage__val">{h.text.value}</span>
                  <span className="k-usage__sub">{h.text.label}</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="k-group">
          <div className="k-row">
            <span className="k-label">{h.balanceTitle}</span>
            <span className="k-pill">{h.balanceDue}</span>
          </div>
          <span className="k-amount">{h.balanceAmount}</span>
          <KButton variant="primary" onClick={onPay}>
            {h.payCta}
          </KButton>
        </div>

        <div className="k-group">
          <div className="k-row">
            <span className="k-h">{h.tabTitle}</span>
            <ChevronRight size={20} strokeWidth={1.75} aria-hidden="true" />
          </div>
          <span className="k-label">{h.tabSub}</span>
          <span style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span className="k-amount" style={{ fontSize: 28 }}>
              {h.tabAmount}
            </span>
            <span className="k-body k-muted">{h.tabOf}</span>
          </span>
          <div className="k-progress" aria-hidden="true">
            <div className="k-progress__fill" style={{ width: `${TAB_FRACTION * 100}%` }} />
          </div>
        </div>
      </div>

      <BottomNav items={navItems} activeKey="home" label={h.nav.home} />
    </div>
  );
}
