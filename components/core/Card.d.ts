import * as React from "react";

/**
 * Content surface: the base container for grouped content.
 *
 * @startingPoint section="Core" subtitle="Bordered / elevated / featured content surface" viewport="700x220"
 */
export interface CardProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  children?: React.ReactNode;
  /** Root element. @default "div" */
  as?: React.ElementType;
  /** Trade the border for a soft drop shadow. @default false */
  elevated?: boolean;
  /** Magenta outline for the recommended option. @default false */
  featured?: boolean;
  /** Decorative icon (Lucide), shown in a tinted tile on the left. */
  icon?: React.ReactNode;
  title?: React.ReactNode;
  /** @default "h3" */
  titleAs?: React.ElementType;
  /** Content below a divider. */
  footer?: React.ReactNode;
  /** CSS padding. @default 24px */
  padding?: string;
}

export function Card(props: CardProps): JSX.Element;
