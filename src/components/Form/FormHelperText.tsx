import React from 'react';
import { themeToken } from '../theme/tokens';
import { SpacingProps } from '../../types/spacing';
import { getSpacingStyles } from '../../utils/styleUtils';
import { useFormControlContext } from './FormControlContext';

export interface FormHelperTextProps extends SpacingProps {
  children: React.ReactNode;
  isInvalid?: boolean;
  className?: string;
}

/**
 * FormHelperText - displays helper text or hints for form fields
 */
export const FormHelperText: React.FC<FormHelperTextProps> = ({
  children,
  isInvalid,
  className = '',
  ...spacingProps
}) => {
  const formCtrlCtx = useFormControlContext();
  const resolvedInvalid = isInvalid ?? formCtrlCtx?.isInvalid ?? false;

  const spacingStyles = getSpacingStyles(spacingProps);

  return (
    <div
      className={className}
      style={{
        color: resolvedInvalid ? themeToken("error.500") : themeToken("secondary.500"),
        fontSize: themeToken("text.sm"),
        marginTop: themeToken("spacing.xs"),
        lineHeight: 1.4,
        ...spacingStyles,
      }}
    >
      {children}
    </div>
  );
};

FormHelperText.displayName = 'FormHelperText';