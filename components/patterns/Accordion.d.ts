import * as React from "react";

/** Expandable list of questions. */
export interface AccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  items: { title: string; content: React.ReactNode; defaultOpen?: boolean }[];
}

export function Accordion(props: AccordionProps): JSX.Element;
