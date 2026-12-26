import React from "react";

const TONES = {
  neutral: { solid: "var(--neutral-700)", soft: "var(--neutral-100)", softText: "var(--neutral-700)" },
  primary: { solid: "var(--primary-strong)", soft: "var(--magenta-50)", softText: "var(--magenta-700)" },
  success: { solid: "var(--success)", soft: "var(--success-50)", softText: "var(--success-700)" },
  warning: { solid: "var(--warning)", soft: "var(--warning-50)", softText: "var(--warning-700)" },
  danger: { solid: "var(--danger)", soft: "var(--danger-50)", softText: "var(--danger-700)" },
};

/** Small status/label pill. `soft` (tinted) by default; `solid` for emphasis. */
export function Badge({ children, tone = "neutral", variant = "soft", style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  const styles =
    variant === "solid"
      ? { background: t.solid, color: "var(--text-on-dark)" }
      : { background: t.soft, color: t.softText };

  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        padding: "5px 10px",
        borderRadius: "var(--radius-pill)",
        display: "inline-flex",
        alignItems: "center",
        lineHeight: 1,
        ...styles,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
