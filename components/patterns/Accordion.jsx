import React from "react";
import { cx } from "../core/cx.js";

/** FAQ built on native details/summary: works without JavaScript. */
export function Accordion({ items, className, ...rest }) {
  return (
    <div {...rest} className={cx("ag-accordion", className)}>
      {items.map((item, i) => (
        <details key={i} open={item.defaultOpen}>
          <summary>{item.title}</summary>
          <div className="ag-accordion__content">{item.content}</div>
        </details>
      ))}
    </div>
  );
}
