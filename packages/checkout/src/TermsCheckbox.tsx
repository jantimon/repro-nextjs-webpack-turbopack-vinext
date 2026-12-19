import { useState } from "react";
import { css, styled } from "@yak/react";
import { fontSize, fontWeight, spacing } from "@example/theme";
import { Checkbox } from "@example/ui";
import { LazyTermsDialog } from "./LazyTermsDialog";

type TermsCheckboxProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  error?: string;
};

export function TermsCheckbox({ checked, onChange, error }: TermsCheckboxProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <Wrapper $invalid={Boolean(error)}>
      <Checkbox
        checked={checked}
        onChange={onChange}
        label={
          <>
            I accept the{" "}
            <button type="button" aria-haspopup="dialog" onClick={() => setDialogOpen(true)}>
              terms and conditions
            </button>{" "}
            and have read the privacy notice.
          </>
        }
      />
      {error && <p role="alert">{error}</p>}
      {dialogOpen && <LazyTermsDialog onClose={() => setDialogOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.div<{ $invalid: boolean }>`
  & button {
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    font: inherit;
    text-decoration: underline;
    cursor: pointer;
  }

  & > p {
    margin: ${spacing.xs} 0 0;
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.bold};
  }

  ${({ $invalid }) =>
    $invalid &&
    css`
      padding-left: ${spacing.sm};
      border-left: 3px solid;
    `}
`;
