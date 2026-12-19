import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { getAddress, type Order } from "./accountData";
import { AddressBlock } from "./AddressBlock";

export function OrderAddresses({ order }: { order: Order }) {
  const delivery = getAddress(order.deliveryAddressId);
  const billing = getAddress(order.billingAddressId);
  const same = order.deliveryAddressId === order.billingAddressId;

  return (
    <Columns aria-label="Addresses">
      {delivery && (
        <div>
          <Heading>Delivery address</Heading>
          <AddressBlock address={delivery} />
        </div>
      )}
      {billing && (
        <div>
          <Heading>Billing address</Heading>
          {same ? <p>Same as delivery address</p> : <AddressBlock address={billing} muted />}
        </div>
      )}
    </Columns>
  );
}

const Columns = styled.section`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.lg};

  p {
    margin: 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: ${spacing.xl};
  }
`;

const Heading = styled.h3`
  margin: 0 0 ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-transform: uppercase;
`;
