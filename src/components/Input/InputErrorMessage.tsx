import React from "react";
import { themeToken } from "../theme/tokens";

export interface InputErrorMessageProps {
  id: string;
  message: string;
}

/**
 * Error message displayed below Input when `isInvalid` and `errorMessage` are set.
 */
export function InputErrorMessage({ id, message }: InputErrorMessageProps) {
  return (
    <div
      id={id}
      style={{
        color: themeToken("error.500"),
        fontSize: themeToken("text.sm"),
        marginTop: themeToken("spacing.xs"),
      }}
    >
      {message}
    </div>
  );
}