import { useId } from "react";
import { css, styled } from "@yak/react";
import {
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  motion,
  radius,
  spacing,
} from "@example/theme";

type TextAreaProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  rows?: number;
  hint?: string;
  error?: string;
};

export function TextArea({
  label,
  value,
  onChange,
  maxLength,
  rows = 4,
  hint,
  error,
}: TextAreaProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;
  const remaining = maxLength === undefined ? undefined : maxLength - value.length;

  return (
    <Field>
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        rows={rows}
        value={value}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        onChange={(event) => onChange(event.target.value)}
        $invalid={Boolean(error)}
      />
      <Footer $error={Boolean(error)}>
        {message ? <span id={messageId}>{message}</span> : <span />}
        {remaining !== undefined && (
          <span aria-live="polite">
            {remaining} {remaining === 1 ? "character" : "characters"} left
          </span>
        )}
      </Footer>
    </Field>
  );
}

const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};

  & > label {
    color: ${colors.text};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }
`;

const Input = styled.textarea<{ $invalid: boolean }>`
  ${focusRing};
  width: 100%;
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.danger : colors.borderStrong)};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  color: ${colors.text};
  font: inherit;
  font-size: ${fontSize.md};
  line-height: ${lineHeight.normal};
  resize: vertical;
  transition: border-color ${motion.fast};

  &:hover {
    border-color: ${colors.text};
  }
`;

const Footer = styled.div<{ $error: boolean }>`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  & > span:last-child {
    font-variant-numeric: tabular-nums;
  }

  ${({ $error }) =>
    $error &&
    css`
      & > span:first-child {
        color: ${colors.danger};
      }
    `}
`;
