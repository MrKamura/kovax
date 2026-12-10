import type { ButtonProps } from "../components/Button/Button.types";
import type { ButtonStyleProps } from "../components/Button/Button.types";

/**
 * Extract style-related props from a ButtonProps object.
 * Handles the `fullWidth` shorthand (converts to `w: "100%"`).
 */
export const extractStyleProps = (
  props: Partial<ButtonProps>,
): ButtonStyleProps & { disabled?: boolean } => {
  const {
    variant,
    color,
    size,
    shadow,
    w,
    fullWidth,
    h,
    bg,
    textColor,
    borderRadius,
    borderColor,
    disabled,
  } = props;

  return {
    variant,
    color,
    size,
    shadow,
    w: fullWidth ? "100%" : w,
    h,
    bg,
    textColor,
    borderRadius,
    borderColor,
    disabled,
  };
};