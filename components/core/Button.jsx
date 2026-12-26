import React from "react";

const SIZES = {
  sm: { padding: "8px 16px", font: "13px" },
  md: { padding: "12px 22px", font: "14px" },
  lg: { padding: "15px 30px", font: "16px" },
};

/**
 * Atrida Button — pill-shaped action. Primary carries white text on the
 * accessible magenta (--primary-strong); the raw brand magenta is reserved
 * for large/decorative use.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  block = false,
  onClick,
  style,
  ...rest
}) {
  const s = SIZES[size] || SIZES.md;

  const variants = {
    primary: {
      background: "var(--primary-strong)",
      color: "var(--text-on-dark)",
      border: "1.5px solid transparent",
    },
    secondary: {
      background: "var(--background)",
      color: "var(--text)",
      border: "1.5px solid var(--neutral-200)",
    },
    ghost: {
      background: "transparent",
      color: "var(--link)",
      border: "1.5px solid transparent",
    },
  };

  const base = {
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: s.font,
    padding: s.padding,
    borderRadius: "var(--radius-pill)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    display: block ? "flex" : "inline-flex",
    width: block ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    lineHeight: 1,
    transition: "filter var(--dur-fast) var(--ease-standard), transform var(--dur-fast) var(--ease-standard)",
    ...variants[variant],
    ...style,
  };

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={base}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.filter = "brightness(0.94)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.filter = "none"; }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = "scale(0.97)"; }}
      onMouseUp={(e) => { e.currentTarget.style.transform = "none"; }}
      {...rest}
    >
      {children}
    </button>
  );
}
