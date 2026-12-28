import React from "react";
import { cx } from "../core/cx.js";

/** List of included items, each with a check mark. */
export function CheckList({ items, className, ...rest }) {
  return (
    <ul {...rest} className={cx("ag-check-list", className)}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </ul>
  );
}
