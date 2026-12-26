import React from "react";

/** Text input with optional label and error message. */
export function Input({ label, error, id, style, ...rest }) {
  const inputId = id || (label ? `in-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
  return (
    <div style={{ fontFamily: "var(--font-sans)", display: "flex", flexDirection: "column", gap: "6px" }}>
      {label && (
        <label htmlFor={inputId} style={{ fontSize: "13px", fontWeight: 600, color: "var(--text)" }}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        style={{
          fontFamily: "var(--font-sans)",
          fontSize: "15px",
          color: "var(--text)",
          background: "var(--background)",
          border: `1.5px solid ${error ? "var(--danger)" : "var(--neutral-200)"}`,
          borderRadius: "var(--radius-md)",
          padding: "11px 14px",
          outline: "none",
          transition: "border-color var(--dur-fast) var(--ease-standard), box-shadow var(--dur-fast) var(--ease-standard)",
          ...style,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = error ? "var(--danger)" : "var(--primary)";
          e.currentTarget.style.boxShadow = `0 0 0 3px ${error ? "var(--danger-50)" : "var(--magenta-50)"}`;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error ? "var(--danger)" : "var(--neutral-200)";
          e.currentTarget.style.boxShadow = "none";
        }}
        {...rest}
      />
      {error && <span style={{ fontSize: "12px", color: "var(--danger-600)" }}>{error}</span>}
    </div>
  );
}
