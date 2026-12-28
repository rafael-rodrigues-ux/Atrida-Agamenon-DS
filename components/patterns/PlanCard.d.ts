import * as React from "react";

/**
 * Pricing plan card.
 *
 * @startingPoint section="Patterns" subtitle="Plan with deliverables, price and action" viewport="400x640"
 */
export interface PlanCardProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  name: string;
  subtitle?: string;
  description?: string;
  /** Inheritance line, e.g. "Tudo do Entrada, mais:". */
  base?: string;
  groups?: { title?: string; items: React.ReactNode[] }[];
  price: React.ReactNode;
  action?: { label: string; href: string };
  /** Recommended plan: magenta outline and primary button. One per group. @default false */
  featured?: boolean;
}

export function PlanCard(props: PlanCardProps): JSX.Element;
