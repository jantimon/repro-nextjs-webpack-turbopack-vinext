import { useId, type InputHTMLAttributes } from "react";
import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  motion,
  radius,
  spacing,
  visuallyHidden,
} from "@example/theme";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
  hideLabel?: boolean;
};

export function TextField({
  label,
  hint,
  error,
  hideLabel = false,
  id,
  type = "text",
  ...rest
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <Field>
      <Label htmlFor={inputId} $hidden={hideLabel}>
        {label}
      </Label>
      <Input
        id={inputId}
        type={type}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        $invalid={Boolean(error)}
        {...rest}
      />
      {message && (
        <Message id={messageId} $error={Boolean(error)}>
          {message}
        </Message>
      )}
    </Field>
  );
}

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  min-width: 0;
`;

const Label = styled.label<{ $hidden: boolean }>`
  color: ${colors.text};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};

  ${({ $hidden }) =>
    $hidden &&
    css`
      ${visuallyHidden};
    `}
`;

const Input = styled.input<{ $invalid: boolean }>`
  ${focusRing};
  width: 100%;
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.danger : colors.borderStrong)};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-size: ${fontSize.md};
  transition: border-color ${motion.fast};

  &::placeholder {
    color: ${colors.textMuted};
  }

  &:hover:not(:disabled) {
    border-color: ${colors.text};
  }

  &:disabled {
    background: ${colors.surfaceRaised};
    cursor: not-allowed;
  }
`;

const Message = styled.p<{ $error: boolean }>`
  margin: 0;
  color: ${({ $error }) => ($error ? colors.danger : colors.textMuted)};
  font-size: ${fontSize.xs};
`;
