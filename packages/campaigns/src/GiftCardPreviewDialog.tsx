import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, lineHeight, radius, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import type { CardDesign } from "./campaignContent";
import { GiftCardDesign } from "./GiftCardDesign";

type GiftCardPreviewDialogProps = {
  onClose: () => void;
  design: CardDesign;
  amount: number;
  message: string;
};

export default function GiftCardPreviewDialog({
  onClose,
  design,
  amount,
  message,
}: GiftCardPreviewDialogProps) {
  const lines = message.trim() === "" ? [] : message.trim().split("\n");

  return (
    <Dialog open onClose={onClose} title="Preview" size="lg">
      <Layout>
        <GiftCardDesign design={design} amount={amount} />
        <Letter>
          <p>You have received a Cairnline Outdoor gift card worth {formatPrice(amount)}.</p>
          {lines.length > 0 ? (
            <blockquote>
              {lines.map((line, index) => (
                <p key={index}>{line}</p>
              ))}
            </blockquote>
          ) : (
            <p>Add a personal message to show it here.</p>
          )}
          <p>
            Redeem it online at checkout or in any of our stores. The code and PIN appear here once
            the card is paid.
          </p>
        </Letter>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};

  ${breakpoints.md} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: start;
  }
`;

const Letter = styled.div`
  display: grid;
  gap: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  blockquote {
    margin: 0;
    padding: ${spacing.md} ${spacing.lg};
    border-left: 3px solid ${colors.accent};
    border-radius: ${radius.sm};
    background: ${colors.accentSubtle};
    color: ${colors.text};
    font-size: ${fontSize.md};
    font-style: italic;
  }
`;
