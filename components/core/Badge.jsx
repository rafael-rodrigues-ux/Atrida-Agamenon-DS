import React from "react";
import { cx } from "./cx.js";

/** Small status/label pill. `soft` (tinted) by default; `solid` for emphasis. */
export function Badge({ children, tone = "neutral", variant = "soft", className, ...rest }) {
  return (
    <span {...rest} className={cx("ag-badge", `ag-badge--${tone}`, variant === "solid" && "ag-badge--solid", className)}>
      {children}
    </span>
  );
}
