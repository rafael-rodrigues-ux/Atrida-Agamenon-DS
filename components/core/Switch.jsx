import React from "react";

/** On/off toggle. Controlled via `checked` + `onChange`. */
export function Switch({ checked = false, onChange, disabled = false, style, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange && onChange(!checked)}
      style={{
        all: "unset",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        width: "44px",
        height: "26px",
        borderRadius: "var(--radius-pill)",
        background: checked ? "var(--primary)" : "var(--neutral-200)",
        position: "relative",
        transition: "background var(--dur-base) var(--ease-standard)",
        display: "inline-block",
        flexShrink: 0,
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: "absolute",
          top: "3px",
          left: checked ? "21px" : "3px",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "var(--white)",
          boxShadow: "var(--shadow-xs)",
          transition: "left var(--dur-base) var(--ease-standard)",
        }}
      />
    </button>
  );
}
