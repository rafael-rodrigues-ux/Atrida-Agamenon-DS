import * as React from "react";

/** Small uppercase status pill. */
export interface BadgeProps {
  children: React.ReactNode;
  /** @default "neutral" */
  tone?: "neutral" | "primary" | "success" | "warning" | "danger";
  /** @default "soft" */
  variant?: "soft" | "solid";
  style?: React.CSSProperties;
}

export function Badge(props: BadgeProps): JSX.Element;
