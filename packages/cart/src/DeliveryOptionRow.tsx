import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";

type DeliveryOptionRowProps = {
  title: string;
  price: number;
  when: string;
};

export function DeliveryOptionRow({ title, price, when }: DeliveryOptionRowProps) {
  return (
    <span>
      <Title>
        {title}
        <span>{price === 0 ? "Free" : formatPrice(price)}</span>
      </Title>
      <When>{when}</When>
    </span>
  );
}

const Title = styled.span`
  display: flex;
  justify-content: space-between;
  gap: ${spacing.md};
  font-weight: ${fontWeight.medium};

  & span {
    color: ${colors.success};
  }
`;

const When = styled.span`
  display: block;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
