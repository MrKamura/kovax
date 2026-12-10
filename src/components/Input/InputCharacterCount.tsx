import React from "react";
import { themeToken } from "../theme/tokens";

export interface InputCharacterCountProps {
  id: string;
  current: number;
  max: number;
}

/**
 * Character counter displayed below Input when `showCharacterCount` and `maxLength` are set.
 */
export function InputCharacterCount({ id, current, max }: InputCharacterCountProps) {
  return (
    <div
      id={id}
      style={{
        marginTop: themeToken("spacing.xs"),
        fontSize: themeToken("text.sm"),
        color: themeToken("secondary.600"),
        textAlign: "right",
      }}
    >
      {`${current} / ${max}`}
    </div>
  );
}