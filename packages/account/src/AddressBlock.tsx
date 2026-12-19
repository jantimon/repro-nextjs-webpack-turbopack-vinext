import { styled } from "@yak/react";
import { colors, fontSize, lineHeight } from "@example/theme";
import type { Address } from "./accountData";

type AddressBlockProps = {
  address: Address;
  muted?: boolean;
};

export function AddressBlock({ address, muted = false }: AddressBlockProps) {
  return (
    <Postal $muted={muted}>
      <strong>{address.name}</strong>
      <br />
      {address.street}
      <br />
      {address.postcode} {address.town}
      <br />
      {address.country}
    </Postal>
  );
}

const Postal = styled.address<{ $muted: boolean }>`
  color: ${({ $muted }) => ($muted ? colors.textMuted : colors.text)};
  font-size: ${fontSize.sm};
  font-style: normal;
  line-height: ${lineHeight.normal};

  strong {
    color: ${colors.text};
  }
`;
