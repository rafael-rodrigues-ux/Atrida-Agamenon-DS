import * as React from "react";

/** List of included items. */
export interface CheckListProps extends Omit<React.HTMLAttributes<HTMLUListElement>, "children"> {
  items: React.ReactNode[];
}

export function CheckList(props: CheckListProps): JSX.Element;
