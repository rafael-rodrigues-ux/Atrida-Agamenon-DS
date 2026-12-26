import * as React from "react";

/** Single-line text input with label and error states. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  /** Error message; also turns the field red. */
  error?: string;
}

export function Input(props: InputProps): JSX.Element;
