import * as React from "react";

/**
 * Rounded content surface — the base container for grouped content.
 *
 * @startingPoint section="Core" subtitle="Bordered / elevated content surface" viewport="700x220"
 */
export interface CardProps {
  children: React.ReactNode;
  /** Trade the border for a soft drop shadow. @default false */
  elevated?: boolean;
  /** CSS padding. @default "24px" */
  padding?: string;
  style?: React.CSSProperties;
}

export function Card(props: CardProps): JSX.Element;
