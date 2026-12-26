import * as React from "react";

/** Removable chip / filter tag. */
export interface TagProps {
  children: React.ReactNode;
  /** When set, renders a remove (×) button. */
  onRemove?: () => void;
  style?: React.CSSProperties;
}

export function Tag(props: TagProps): JSX.Element;
