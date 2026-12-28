import React from "react";
import { cx } from "./cx.js";

/** Text input with optional label and error message. */
export function Input({ label, error, id, className, "aria-describedby": describedBy, ...rest }) {
  const autoId = React.useId();
  const inputId = id || autoId;
  const errorId = `${inputId}-error`;
  return (
    <div className="ag-field">
      {label && <label className="ag-field__label" htmlFor={inputId}>{label}</label>}
      <input
        {...rest}
        id={inputId}
        className={cx("ag-field__input", className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={cx(describedBy, error && errorId) || undefined}
      />
      {error && <span className="ag-field__error" id={errorId}>{error}</span>}
    </div>
  );
}
