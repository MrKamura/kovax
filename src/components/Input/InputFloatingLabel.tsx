import React from "react";

export interface InputFloatingLabelProps {
  id: string;
  text: string | undefined;
  floated: boolean;
  style: React.CSSProperties;
}

/**
 * Floating caption label for Input when `floatingLabel` is true.
 * Animates from placeholder position to top of the input.
 */
export function InputFloatingLabel({ id, text, floated, style }: InputFloatingLabelProps) {
  return (
    <label
      htmlFor={id}
      style={style}
      data-testid="kv-input-floating-label"
      data-floated={floated ? "true" : "false"}
    >
      {text}
    </label>
  );
}