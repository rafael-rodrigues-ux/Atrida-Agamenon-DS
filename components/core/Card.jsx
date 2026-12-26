import React from "react";

/** Content surface. `elevated` swaps the border for a soft shadow. */
export function Card({ children, elevated = false, padding = "24px", style, ...rest }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        background: "var(--background)",
        border: elevated ? "1px solid transparent" : "1px solid var(--border)",
        boxShadow: elevated ? "var(--shadow-md)" : "none",
        borderRadius: "var(--radius-lg)",
        padding,
        color: "var(--text)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
