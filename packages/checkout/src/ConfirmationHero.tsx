import { useEffect, useState } from "react";
import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Illustration } from "@example/ui";
import { confirmedOrder } from "./checkoutData";

export function ConfirmationHero() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyNumber = () => {
    void navigator.clipboard.writeText(confirmedOrder.number).then(() => setCopied(true));
  };

  return (
    <Hero>
      <Illustration name="tent" size={140} />
      <div>
        <h1>Thank you, your order is in</h1>
        <p>
          We sent the confirmation to <strong>{confirmedOrder.email}</strong>. You can follow the
          parcel from there or in your account.
        </p>
        <OrderNumber>
          <span>Order number</span>
          <strong>{confirmedOrder.number}</strong>
          <button type="button" onClick={copyNumber} aria-live="polite">
            {copied ? "Copied" : "Copy"}
          </button>
        </OrderNumber>
      </div>
    </Hero>
  );
}

const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${spacing.lg};
  margin-block: ${spacing.xl};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.successSubtle};
  text-align: center;

  & h1 {
    margin: 0 0 ${spacing.sm};
    font-size: ${fontSize.xxl};
    font-weight: ${fontWeight.bold};
  }

  & p {
    margin: 0;
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    flex-direction: row;
    gap: ${spacing.xxl};
    padding: ${spacing.xxl};
    text-align: left;

    & h1 {
      font-size: ${fontSize.display};
    }
  }
`;

const OrderNumber = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};
  background: ${colors.surface};
  font-size: ${fontSize.sm};

  & > strong {
    font-size: ${fontSize.md};
    letter-spacing: 0.04em;
  }

  & > button {
    border: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    cursor: pointer;
  }
`;
