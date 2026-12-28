import * as React from "react";

/** Feature-by-plan comparison table. */
export interface ComparisonTableProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Accessible name of the scrollable region. */
  label: string;
  /** Header of the first column, e.g. "Entregável". */
  rowHeader: string;
  columns: string[];
  /** `true` renders a check, `false` renders `noLabel`, anything else renders as is. */
  rows: { label: string; values: (boolean | React.ReactNode)[] }[];
  /** Index of the highlighted column. */
  highlight?: number;
  /** @default "Incluído" */
  yesLabel?: string;
  /** @default "Não" */
  noLabel?: string;
}

export function ComparisonTable(props: ComparisonTableProps): JSX.Element;
