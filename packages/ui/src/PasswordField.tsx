import { useId, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";
import { Icon } from "./Icon";
import { IconButton } from "./IconButton";

type PasswordFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: "current-password" | "new-password";
  error?: string;
};

export function PasswordField({ label, value, onChange, autoComplete, error }: PasswordFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const [visible, setVisible] = useState(false);

  return (
    <Field>
      <label htmlFor={id}>{label}</label>
      <InputRow $invalid={Boolean(error)}>
        <input
          id={id}
          type={visible ? "text" : "password"}
          value={value}
          autoComplete={autoComplete}
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.value)}
        />
        <IconButton
          size="sm"
          label={visible ? "Hide password" : "Show password"}
          pressed={visible}
          icon={<Icon name={visible ? "eyeOff" : "eye"} size={18} />}
          onClick={() => setVisible((current) => !current)}
        />
      </InputRow>
      {error && (
        <p id={errorId} role="alert">
          {error}
        </p>
      )}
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

  & > p {
    margin: 0;
    color: ${colors.danger};
    font-size: ${fontSize.xs};
  }
`;

const InputRow = styled.div<{ $invalid: boolean }>`
  display: flex;
  align-items: center;
  gap: ${spacing.xs};
  padding-right: ${spacing.xs};
  border: 1px solid ${colors.borderStrong};
  border-radius: ${radius.sm};
  background: ${colors.surface};
  transition: border-color ${motion.fast};

  &:hover {
    border-color: ${colors.text};
  }

  & > input {
    ${focusRing};
    flex: 1;
    min-width: 0;
    padding: ${spacing.sm} ${spacing.md};
    border: 0;
    border-radius: ${radius.sm};
    background: transparent;
    color: ${colors.text};
    font: inherit;
    font-size: ${fontSize.md};
  }

  ${({ $invalid }) =>
    $invalid &&
    css`
      border-color: ${colors.danger};
    `}
`;
