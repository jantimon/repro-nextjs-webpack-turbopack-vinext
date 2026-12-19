import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Accordion, Dialog } from "@example/ui";

type ReturnPolicyDialogProps = { onClose: () => void };

const steps = [
  "Open your order in your account and choose the items to send back.",
  "Print the free return label, or show the code in any store.",
  "Pack the items and drop the parcel at a post office within 30 days.",
  "We refund you within five working days after the parcel arrives.",
];

const exceptions = [
  {
    id: "hygiene",
    title: "Hygiene items",
    content: "Opened water filters, mouthpieces and underwear cannot be returned.",
  },
  {
    id: "cut",
    title: "Cut to length",
    content: "Ropes, webbing and cord cut to your order are excluded from returns.",
  },
  {
    id: "gas",
    title: "Gas cartridges",
    content: "Cartridges can only be returned unopened and in a store.",
  },
];

export default function ReturnPolicyDialog({ onClose }: ReturnPolicyDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Returns" size="md">
      <Steps>
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </Steps>
      <Subtitle>Exceptions</Subtitle>
      <Accordion items={exceptions} />
    </Dialog>
  );
}

const Steps = styled.ol`
  display: grid;
  gap: ${spacing.sm};
  margin: 0 0 ${spacing.xl};
  padding-left: ${spacing.lg};
  font-size: ${fontSize.sm};

  & > li::marker {
    color: ${colors.primary};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const Subtitle = styled.h3`
  margin: 0 0 ${spacing.sm};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
`;
