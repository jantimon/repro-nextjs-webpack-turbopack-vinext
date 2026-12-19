import Link from "next/link";
import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, focusRing, fontSize, fontWeight, spacing } from "@example/theme";
import { Badge } from "@example/ui";

type RentalOptionProps = { productSlug: string; pricePerDay: number };

export function RentalOption({ productSlug, pricePerDay }: RentalOptionProps) {
  const weekend = pricePerDay * 3;
  return (
    <Option>
      <Badge tone="success">Rent</Badge>
      <p>
        Rent it from <strong>{formatPrice(pricePerDay)} a day</strong>, a weekend for{" "}
        {formatPrice(weekend)}
      </p>
      <RentLink href={`/stores?rent=${productSlug}`}>Check dates</RentLink>
    </Option>
  );
}

const Option = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};

  & strong {
    font-weight: ${fontWeight.bold};
  }
`;

const RentLink = styled(Link)`
  ${focusRing};
  margin-left: auto;
  color: ${colors.primary};
  text-decoration: none;

  &:hover {
    color: ${colors.primaryHover};
    text-decoration: underline;
  }
`;
