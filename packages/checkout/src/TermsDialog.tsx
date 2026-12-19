import { styled } from "@yak/react";
import { breakpoints, fontSize, lineHeight, spacing } from "@example/theme";
import { Accordion, Dialog } from "@example/ui";
import { termsSections } from "./checkoutData";

export default function TermsDialog({ onClose }: { onClose: () => void }) {
  return (
    <Dialog open onClose={onClose} title="Terms and conditions" size="lg">
      <Accordion
        defaultOpenId={termsSections[0]?.id}
        items={termsSections.map((section) => ({
          id: section.id,
          title: section.title,
          content: <Text>{section.text}</Text>,
        }))}
      />
    </Dialog>
  );
}

const Text = styled.p`
  margin: 0 0 ${spacing.md};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  ${breakpoints.md} {
    max-width: 60ch;
    font-size: ${fontSize.md};
  }
`;
