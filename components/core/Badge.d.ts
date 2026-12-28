import * as React from "react";

/** Small uppercase status pill. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  /** @default "neutral" */
  tone?: "neutral" | "primary" | "success" | "warning" | "danger";
  /** @default "soft" */
  variant?: "soft" | "solid";
}

export function Badge(props: BadgeProps): JSX.Element;
