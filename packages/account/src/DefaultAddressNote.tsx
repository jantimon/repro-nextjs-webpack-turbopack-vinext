import { styled } from "@yak/react";
import { colors, fontWeight } from "@example/theme";
import { Notice } from "@example/ui";
import { defaultAddressIds, getAddress } from "./accountData";

export function DefaultAddressNote() {
  const delivery = getAddress(defaultAddressIds.delivery);
  const billing = getAddress(defaultAddressIds.billing);

  if (!delivery || !billing) {
    return (
      <Notice tone="warning" title="No default address">
        Choose a default address to check out faster.
      </Notice>
    );
  }

  return (
    <Notice title="Default addresses">
      We deliver to{" "}
      <Place>
        {delivery.street}, {delivery.town}
      </Place>{" "}
      and send invoices to{" "}
      <Place>
        {billing.street}, {billing.town}
      </Place>
      . You can pick another address for each order at checkout.
    </Notice>
  );
}

const Place = styled.strong`
  color: ${colors.text};
  font-weight: ${fontWeight.bold};
  white-space: nowrap;
`;
