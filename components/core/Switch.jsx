import React from "react";
import { cx } from "./cx.js";

/** On/off toggle. Controlled via `checked` + `onChange`. Needs an accessible name. */
export function Switch({ checked = false, onChange, disabled = false, className, ...rest }) {
  return (
    <button
      {...rest}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange && onChange(!checked)}
      className={cx("ag-switch", className)}
    />
  );
}
