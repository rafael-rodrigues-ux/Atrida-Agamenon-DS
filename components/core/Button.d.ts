import * as React from "react";

/**
 * Action button. Renders `<a>` when `href` is set.
 *
 * @startingPoint section="Core" subtitle="Primary / secondary / ghost / inverse button" viewport="700x150"
 */
export interface ButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  children: React.ReactNode;
  /** `inverse` is the dark button for magenta areas. @default "primary" */
  variant?: "primary" | "secondary" | "ghost" | "inverse";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  /** Full-width. @default false */
  block?: boolean;
  /** Turns the button into a link. */
  href?: string;
  target?: string;
  rel?: string;
  /** Only applies without `href`. @default "button" */
  type?: "button" | "submit" | "reset";
}

export function Button(props: ButtonProps): JSX.Element;
