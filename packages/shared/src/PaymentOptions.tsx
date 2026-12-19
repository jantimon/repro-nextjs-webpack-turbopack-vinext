import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Tooltip } from "@example/ui";
import { PaymentMark, type PaymentMethod } from "./PaymentMark";

const methods: PaymentMethod[] = ["card", "wallet", "invoice", "transfer", "instalments"];
const INSTALMENT_MINIMUM = 20000;

export function PaymentOptions() {
  return (
    <Wrapper aria-labelledby="payment-options-title">
      <h2 id="payment-options-title">Pay the way you like</h2>
      <Marks>
        {methods.map((method) =>
          method === "instalments" ? (
            <li key={method}>
              <Tooltip
                content={`Spread orders over ${formatPrice(INSTALMENT_MINIMUM)} across 3 to 24 months.`}
              >
                <PaymentMark method={method} highlighted />
              </Tooltip>
            </li>
          ) : (
            <li key={method}>
              <PaymentMark method={method} />
            </li>
          ),
        )}
      </Marks>
      <p>Invoice is available from your second order. All payments are encrypted.</p>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  padding-block: ${spacing.lg};

  & > h2 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }
`;

const Marks = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin: 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    gap: ${spacing.sm};
  }
`;
