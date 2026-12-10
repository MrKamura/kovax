import React from "react";
import { themeToken } from "../theme/tokens";

export interface InputClearButtonProps {
  ariaLabel: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Clear button rendered inside Input when `clearable` is true and the input has a value.
 */
export function InputClearButton({ ariaLabel, onClick }: InputClearButtonProps) {
  return (
    <button
      type="button"
      data-testid="kv-input-clear"
      aria-label={ariaLabel}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      style={{
        position: "absolute",
        top: "50%",
        right: themeToken("spacing.xs"),
        transform: "translateY(-50%)",
        zIndex: 6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "1.75rem",
        height: "1.75rem",
        padding: 0,
        border: "none",
        borderRadius: themeToken("borderRadius.sm"),
        background: "transparent",
        color: themeToken("secondary.600"),
        cursor: "pointer",
        lineHeight: 1,
      }}
    >
      <span aria-hidden style={{ fontSize: "1.125rem", fontWeight: 600 }}>
        ×
      </span>
    </button>
  );
}