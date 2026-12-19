import { styled } from "@yak/react";
import { fontSize, fontWeight, spacing } from "@example/theme";
import { RadioGroup } from "@example/ui";
import { returnReasons } from "./accountData";

type ReturnReasonListProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ReturnReasonList({ value, onChange }: ReturnReasonListProps) {
  return (
    <Fieldset>
      <legend>Why are you sending it back?</legend>
      <RadioGroup
        name="return-reason"
        value={value}
        options={returnReasons.map((reason) => ({
          value: reason.value,
          title: reason.title,
          description: reason.description,
        }))}
        onChange={onChange}
      />
    </Fieldset>
  );
}

const Fieldset = styled.fieldset`
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;

  legend {
    margin-bottom: ${spacing.sm};
    padding: 0;
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;
