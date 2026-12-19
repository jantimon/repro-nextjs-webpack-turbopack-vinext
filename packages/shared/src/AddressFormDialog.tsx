import { useCallback, useState, type FormEvent } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Button, Checkbox, Dialog, Select, TextField } from "@example/ui";
import { PostcodeLookup } from "./PostcodeLookup";

type AddressFields = {
  name: string;
  street: string;
  postcode: string;
  town: string;
  country: string;
};

type AddressFormDialogProps = {
  onClose: () => void;
  title: string;
  initialAddress?: AddressFields;
  onSave: (address: AddressFields, makeDefault: boolean) => void;
};

const countries = ["Velmora", "Arvenne", "Selvia", "Orlesse", "Kessmark", "Tavren"].map(
  (country) => ({ value: country, label: country }),
);

const emptyAddress: AddressFields = {
  name: "",
  street: "",
  postcode: "",
  town: "",
  country: "Velmora",
};

const requiredFields: { key: keyof AddressFields; message: string }[] = [
  { key: "name", message: "Enter the recipient's name." },
  { key: "street", message: "Enter a street and house number." },
  { key: "postcode", message: "Enter a postcode." },
  { key: "town", message: "Enter a town." },
];

export default function AddressFormDialog({
  onClose,
  title,
  initialAddress = emptyAddress,
  onSave,
}: AddressFormDialogProps) {
  const [address, setAddress] = useState<AddressFields>(initialAddress);
  const [makeDefault, setMakeDefault] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const errors = requiredFields.filter((field) => address[field.key].trim() === "");
  const errorFor = (key: keyof AddressFields) =>
    submitted ? errors.find((field) => field.key === key)?.message : undefined;

  const update = (key: keyof AddressFields, value: string) => {
    setAddress((current) => ({ ...current, [key]: value }));
  };
  const fillTown = useCallback((town: string) => {
    setAddress((current) => (current.town ? current : { ...current, town }));
  }, []);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    if (errors.length > 0) {
      return;
    }
    onSave(address, makeDefault);
  };

  return (
    <Dialog open onClose={onClose} title={title}>
      <Form onSubmit={submit} noValidate>
        {submitted && errors.length > 0 && (
          <ErrorSummary role="alert" tabIndex={-1}>
            Please check {errors.length === 1 ? "one field" : `${errors.length} fields`} below.
          </ErrorSummary>
        )}
        <TextField
          label="Full name or company"
          value={address.name}
          autoComplete="name"
          error={errorFor("name")}
          onChange={(event) => update("name", event.target.value)}
        />
        <TextField
          label="Street and house number"
          value={address.street}
          autoComplete="street-address"
          error={errorFor("street")}
          onChange={(event) => update("street", event.target.value)}
        />
        <Row>
          <PostcodeLookup
            country={address.country}
            value={address.postcode}
            error={errorFor("postcode")}
            onChange={(value) => update("postcode", value)}
            onTownFound={fillTown}
          />
          <TextField
            label="Town"
            value={address.town}
            autoComplete="address-level2"
            error={errorFor("town")}
            onChange={(event) => update("town", event.target.value)}
          />
        </Row>
        <Select
          label="Country"
          value={address.country}
          options={countries}
          onChange={(value) => update("country", value)}
        />
        <Checkbox
          label="Use as my default delivery address"
          checked={makeDefault}
          onChange={setMakeDefault}
        />
        <Actions $stacked={submitted && errors.length > 0}>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save address</Button>
        </Actions>
      </Form>
    </Dialog>
  );
}

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.md};

  label {
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }

  ${breakpoints.sm} {
    grid-template-columns: 160px minmax(0, 1fr);
  }
`;

const ErrorSummary = styled.p`
  ${focusRing};
  margin: 0;
  padding: ${spacing.sm} ${spacing.md};
  border-left: 3px solid ${colors.danger};
  border-radius: ${radius.sm};
  background: ${colors.dangerSubtle};
  color: ${colors.text};
  font-size: ${fontSize.sm};
`;

const Actions = styled.div<{ $stacked: boolean }>`
  display: flex;
  flex-direction: column-reverse;
  gap: ${spacing.sm};
  margin-top: ${spacing.sm};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: flex-end;
  }

  ${({ $stacked }) =>
    $stacked &&
    css`
      padding-top: ${spacing.md};
      border-top: 1px solid ${colors.border};
    `}
`;
