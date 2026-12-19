import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { DefinitionList, Dialog } from "@example/ui";

const facts = [
  { term: "Instalments", value: "3 or 6 months without interest, 12 or 24 months from 7.9%." },
  { term: "Minimum order", value: "€100 for instalments, no minimum for invoice." },
  { term: "Invoice due", value: "30 days after delivery, by bank transfer." },
  { term: "Credit check", value: "A soft check that does not affect your credit score." },
  { term: "Returns", value: "Returned items come off the invoice or the plan right away." },
];

export default function PaymentInfoDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog open onClose={onClose} title="Paying later">
      <Intro>
        Our payment partner handles invoices and instalment plans. You get a separate email from
        them with the payment details.
      </Intro>
      <DefinitionList items={facts} />
    </Dialog>
  );
}

const Intro = styled.p`
  margin: 0 0 ${spacing.lg};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
