import { useState } from "react";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { LazyAddressFormDialog } from "@example/shared";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { Button, Grid } from "@example/ui";
import { addresses as savedAddresses, defaultAddressIds, type Address } from "./accountData";
import { AddressCard } from "./AddressCard";

type Editing = { mode: "add" } | { mode: "edit"; id: string } | null;

const maxAddresses = 10;

export function AddressBook() {
  const [addresses, setAddresses] = useState<Address[]>(savedAddresses);
  const [editing, setEditing] = useState<Editing>(null);
  const [defaultDeliveryId, setDefaultDeliveryId] = useState(defaultAddressIds.delivery);
  const editedAddress =
    editing?.mode === "edit" ? addresses.find((address) => address.id === editing.id) : undefined;
  const isFull = addresses.length >= maxAddresses;

  const save = (fields: Omit<Address, "id">, makeDefault: boolean) => {
    const id = editing?.mode === "edit" ? editing.id : `new-${addresses.length + 1}`;
    if (editing?.mode === "edit") {
      setAddresses((current) =>
        current.map((address) => (address.id === id ? { ...address, ...fields } : address)),
      );
    } else {
      setAddresses((current) => [...current, { id, ...fields }]);
    }
    if (makeDefault) {
      setDefaultDeliveryId(id);
    }
    setEditing(null);
  };

  const remove = (id: string) => {
    setAddresses((current) => current.filter((address) => address.id !== id));
  };

  return (
    <section aria-labelledby="address-book-title">
      <Header>
        <div>
          <h2 id="address-book-title">Saved addresses</h2>
          <p>{pluralize(addresses.length, "address", "addresses")}</p>
        </div>
        <Button disabled={isFull} onClick={() => setEditing({ mode: "add" })}>
          Add address
        </Button>
      </Header>
      <Grid $columns={2} $gap="md">
        {addresses.map((address) => (
          <AddressCard
            key={address.id}
            address={address}
            isDefaultDelivery={address.id === defaultDeliveryId}
            isDefaultBilling={address.id === defaultAddressIds.billing}
            onEdit={() => setEditing({ mode: "edit", id: address.id })}
            onDelete={() => remove(address.id)}
          />
        ))}
      </Grid>
      {isFull && (
        <Limit>You can save up to {maxAddresses} addresses. Delete one to add another.</Limit>
      )}
      {editing && (
        <LazyAddressFormDialog
          title={editing.mode === "add" ? "Add address" : "Edit address"}
          initialAddress={editedAddress}
          onSave={save}
          onClose={() => setEditing(null)}
        />
      )}
    </section>
  );
}

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};

  h2 {
    margin: 0;
    font-size: ${fontSize.lg};
  }

  p {
    margin: ${spacing.xxs} 0 0;
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const Limit = styled.p`
  margin: ${spacing.md} 0 0;
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    text-align: right;
  }
`;
