import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  radius,
  spacing,
  visuallyHidden,
} from "@example/theme";

const methods = ["Card", "Invoice", "Instalments", "Bank transfer", "Gift card"];

export function PaymentMethods() {
  return (
    <section aria-labelledby="payment-methods-title">
      <Title id="payment-methods-title">Ways to pay</Title>
      <Marks>
        {methods.map((method) => (
          <li key={method}>{method}</li>
        ))}
      </Marks>
    </section>
  );
}

const Title = styled.h2`
  ${visuallyHidden};
`;

const Marks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};

  li {
    padding: ${spacing.xxs} ${spacing.sm};
    border: 1px solid ${colors.border};
    border-radius: ${radius.sm};
    background: ${colors.background};
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    justify-content: flex-end;
    gap: ${spacing.sm};
  }
`;
