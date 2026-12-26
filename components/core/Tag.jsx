import React from "react";

/** Removable chip / filter tag. Renders an × when `onRemove` is provided. */
export function Tag({ children, onRemove, style, ...rest }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "13px",
        fontWeight: 500,
        color: "var(--text)",
        background: "var(--surface)",
        border: "1px solid var(--border)",
        padding: "6px 6px 6px 12px",
        borderRadius: "var(--radius-pill)",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        lineHeight: 1,
        ...style,
      }}
      {...rest}
    >
      {children}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove"
          style={{
            all: "unset",
            cursor: "pointer",
            width: "18px",
            height: "18px",
            borderRadius: "var(--radius-pill)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text-subtle)",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "var(--neutral-200)"; e.currentTarget.style.color = "var(--text)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "var(--text-subtle)"; }}
        >
          ×
        </button>
      )}
    </span>
  );
}
