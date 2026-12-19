import { styled } from "@yak/react";
import { colors, fontSize, lineHeight, spacing, surface } from "@example/theme";

type GiftNotePreviewProps = { message: string; from?: string };

export function GiftNotePreview({ message, from }: GiftNotePreviewProps) {
  return (
    <Card aria-label="Card preview">
      <Fold aria-hidden="true">Cairnline Outdoor</Fold>
      <p>{message || "Your message appears here."}</p>
      {from && <p>— {from}</p>}
    </Card>
  );
}

const Card = styled.figure`
  ${surface};
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin: 0;
  min-height: 160px;
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  & > p {
    grid-column: 2;
    margin: 0;
    padding: ${spacing.lg} ${spacing.lg} 0;
    overflow-wrap: anywhere;
    white-space: pre-line;
  }

  & > p + p {
    padding-top: ${spacing.sm};
    color: ${colors.textMuted};
    text-align: right;
  }
`;

const Fold = styled.span`
  grid-row: 1 / span 2;
  display: grid;
  place-items: center;
  border-right: 1px dashed ${colors.border};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  font-size: ${fontSize.xs};
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;
