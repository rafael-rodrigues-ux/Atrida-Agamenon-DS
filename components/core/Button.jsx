import React from "react";
import { cx } from "./cx.js";

/** Atrida action. Renders a link when `href` is set, a button otherwise. */
export function Button({ children, variant = "primary", size = "md", disabled = false, block = false, href, className, ...rest }) {
  const classes = cx("ag-btn", `ag-btn--${variant}`, size !== "md" && `ag-btn--${size}`, block && "ag-btn--block", className);

  if (href !== undefined) {
    return disabled ? (
      <a {...rest} role="link" aria-disabled="true" onClick={undefined} className={classes}>{children}</a>
    ) : (
      <a {...rest} href={href} className={classes}>{children}</a>
    );
  }
  return <button type="button" {...rest} disabled={disabled} className={classes}>{children}</button>;
}
