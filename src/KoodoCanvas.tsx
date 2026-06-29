"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import { koodoFontVars } from "./fonts";
import "./koodo.css";
import { KStatusBar } from "./primitives";

/**
 * The Koodo "island": a 390×844 phone frame that scales to fit its container
 * (down on narrow viewports, optionally up on the standalone prototype). All
 * styling is scoped under .koodo-scope + the Koodo fonts, so the site's
 * light/dark theme and token system never touch it.
 */
export function KoodoCanvas({
  children,
  label,
  maxScale = 1,
}: {
  children: ReactNode;
  label: string;
  maxScale?: number;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const w = stage.clientWidth;
      setScale(Math.max(0.4, Math.min(maxScale, w / 390)));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [maxScale]);

  return (
    <div className={`koodo-scope ${koodoFontVars}`}>
      <div className="k-stage" ref={stageRef}>
        <div className="k-fit" style={{ width: 390 * scale, height: 844 * scale }}>
          {/* biome-ignore lint/a11y/useSemanticElements: a phone-device mock — a labeled grouping region, not a form fieldset. */}
          <div
            className="k-device"
            style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}
            role="group"
            aria-label={label}
          >
            <KStatusBar />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
