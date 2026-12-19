import { styled } from "@yak/react";
import { breakpoints, fontSize, spacing } from "@example/theme";
import { Dialog, Notice } from "@example/ui";
import type { SizeChart } from "./productDetails";
import { SizeTable } from "./SizeTable";

type SizeGuideDialogProps = {
  onClose: () => void;
  chart: SizeChart;
};

export default function SizeGuideDialog({ onClose, chart }: SizeGuideDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Size guide" size="lg">
      <Body>
        <p>Measure over the clothes you plan to wear underneath, keeping the tape snug.</p>
        <SizeTable chart={chart} />
        <Notice tone="info" title="How it fits">
          {chart.fitNote}
        </Notice>
      </Body>
    </Dialog>
  );
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    gap: ${spacing.xl};
    font-size: ${fontSize.md};
  }
`;
