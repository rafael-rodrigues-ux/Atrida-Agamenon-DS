import * as React from "react";

/** Chip for filters, categories and "not included" items. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  /** Shows a leading × meaning "not included". Takes precedence over `onRemove`. @default false */
  excluded?: boolean;
  /** When set, renders a remove (×) button. */
  onRemove?: () => void;
  /** Accessible name of the remove button. @default "Remover" */
  removeLabel?: string;
}

export function Tag(props: TagProps): JSX.Element;
