import React from "react";
import { cx } from "./cx.js";

const Cross = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 6 6 18" /><path d="m6 6 12 12" />
  </svg>
);

/** Chip. `onRemove` adds a remove button; `excluded` marks something as not included. */
export function Tag({ children, excluded = false, onRemove, removeLabel = "Remover", className, ...rest }) {
  const removable = Boolean(onRemove) && !excluded;
  return (
    <span {...rest} className={cx("ag-tag", excluded && "ag-tag--excluded", removable && "ag-tag--removable", className)}>
      {excluded && <span className="ag-tag__mark"><Cross /></span>}
      {children}
      {removable && (
        <button type="button" className="ag-tag__remove" onClick={onRemove} aria-label={removeLabel}><Cross /></button>
      )}
    </span>
  );
}
