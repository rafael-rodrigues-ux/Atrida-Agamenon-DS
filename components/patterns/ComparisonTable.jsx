import React from "react";
import { cx } from "../core/cx.js";

function Cell({ value, yesLabel, noLabel }) {
  if (value === true) {
    return (
      <>
        <svg className="ag-table__yes" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        <span className="ag-sr-only">{yesLabel}</span>
      </>
    );
  }
  return value === false ? noLabel : value;
}

/** Feature-by-plan table. Scrolls sideways on narrow screens. */
export function ComparisonTable({ label, rowHeader, columns, rows, highlight, yesLabel = "Incluído", noLabel = "Não", className, ...rest }) {
  return (
    <div {...rest} className={cx("ag-table-wrap", className)} role="region" aria-label={label} tabIndex={0}>
      <table className="ag-table">
        <thead>
          <tr>
            <th scope="col">{rowHeader}</th>
            {columns.map((column, i) => <th scope="col" key={i} className={i === highlight ? "is-highlight" : undefined}>{column}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, j) => <td key={j}><Cell value={value} yesLabel={yesLabel} noLabel={noLabel} /></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
