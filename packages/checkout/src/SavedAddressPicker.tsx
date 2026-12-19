import { styled } from "@yak/react";
import { spacing } from "@example/theme";
import { RadioGroup } from "@example/ui";
import { type Address, formatAddress } from "./checkoutData";

type SavedAddressPickerProps = {
  addresses: (Address & { id: string; label: string })[];
  value: string;
  onChange: (id: string) => void;
  name?: string;
};

export function SavedAddressPicker({
  addresses,
  value,
  onChange,
  name = "delivery-address",
}: SavedAddressPickerProps) {
  return (
    <Fieldset>
      <legend>Saved addresses</legend>
      <RadioGroup
        name={name}
        value={value}
        onChange={onChange}
        options={addresses.map((address) => ({
          value: address.id,
          title: `${address.label} · ${address.name}`,
          description: `${formatAddress(address)}, ${address.country}`,
        }))}
      />
    </Fieldset>
  );
}

const Fieldset = styled.fieldset`
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;

  & > legend {
    margin-bottom: ${spacing.sm};
    padding: 0;
  }
`;
