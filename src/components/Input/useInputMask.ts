import { useCallback } from "react";

/**
 * Hook that provides input masking functionality.
 *
 * Mask patterns:
 * - `9` — digit only (0-9)
 * - `a` — lowercase letter
 * - `A` — uppercase letter
 * - `*` — any character
 * - other — literal character
 */
export function useInputMask(mask?: string) {
  const applyMask = useCallback(
    (inputValue: string): string => {
      if (!mask || typeof mask !== "string") return inputValue;

      let result = "";
      let valueIndex = 0;

      for (let i = 0; i < mask.length; i++) {
        const maskPattern = mask[i];

        if (valueIndex >= inputValue.length) {
          break;
        }

        const valueChar = inputValue[valueIndex];

        if (maskPattern === "9") {
          if (/[0-9]/.test(valueChar)) {
            result += valueChar;
            valueIndex++;
          } else {
            valueIndex++;
          }
        } else if (maskPattern === "a" || maskPattern === "A") {
          if (/[a-zA-Z]/.test(valueChar)) {
            result += maskPattern === "a" ? valueChar.toLowerCase() : valueChar.toUpperCase();
            valueIndex++;
          } else {
            valueIndex++;
          }
        } else if (maskPattern === "*") {
          result += valueChar;
          valueIndex++;
        } else {
          result += maskPattern;
          if (valueChar === maskPattern) {
            valueIndex++;
          }
        }
      }

      return result;
    },
    [mask],
  );

  return { applyMask };
}