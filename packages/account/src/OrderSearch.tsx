import { styled } from "@yak/react";
import { colors, spacing, surface } from "@example/theme";
import { TextField } from "@example/ui";

type OrderSearchProps = {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
};

export function OrderSearch({ value, onChange, resultCount }: OrderSearchProps) {
  const hint = value.trim()
    ? `${resultCount} ${resultCount === 1 ? "order matches" : "orders match"}`
    : "Order number, e.g. CO-246587, or a product name";

  return (
    <Form role="search" onSubmit={(event) => event.preventDefault()}>
      <TextField
        type="search"
        label="Search your orders"
        value={value}
        hint={hint}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
      />
    </Form>
  );
}

const Form = styled.form`
  ${surface};
  padding: ${spacing.md};
  background: ${colors.surfaceRaised};

  &:focus-within {
    border-color: ${colors.borderStrong};
  }
`;
