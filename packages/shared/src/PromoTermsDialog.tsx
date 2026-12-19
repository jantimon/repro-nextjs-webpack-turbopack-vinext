import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Dialog, Text } from "@example/ui";

type PromoTermsDialogProps = { onClose: () => void };

const terms = [
  "15% off all fleece and down jackets marked “Winter layers week”.",
  "Valid online and in all stores until Sunday, 23:59.",
  "The discount is taken off at checkout. No code is needed.",
  "Cannot be combined with other vouchers or Club vouchers.",
  "Gift cards and items already reduced are excluded.",
  "Returns within 30 days are refunded at the price you paid.",
];

export default function PromoTermsDialog({ onClose }: PromoTermsDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Offer conditions" size="sm">
      <Terms>
        {terms.map((term) => (
          <li key={term}>
            <Text size="sm">{term}</Text>
          </li>
        ))}
      </Terms>
      <Text size="xs" tone="muted">
        While stocks last. Cairnline Outdoor may end the offer early.
      </Text>
    </Dialog>
  );
}

const Terms = styled.ol`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: 0 0 ${spacing.lg};
  padding-left: ${spacing.lg};

  ${breakpoints.md} {
    gap: ${spacing.md};
  }
`;
