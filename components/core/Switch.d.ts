import * as React from "react";

/** Binary on/off toggle. Pass `aria-label` or `aria-labelledby`. */
export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange" | "onClick"> {
  checked?: boolean;
  onChange?: (next: boolean) => void;
  disabled?: boolean;
}

export function Switch(props: SwitchProps): JSX.Element;
