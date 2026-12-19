import { styled } from "@yak/react";
import { breakpoints, fontSize, lineHeight, spacing } from "@example/theme";
import { Dialog } from "@example/ui";
import { DealCountdown } from "./DealCountdown";

type DealInfoDialogProps = { onClose: () => void; endsAt: string };

const conditions = [
  "The deal price applies until the countdown ends or the deal stock is sold.",
  "Up to three items per customer and order.",
  "Club points are earned on the deal price.",
  "Returns within 30 days are refunded at the deal price.",
];

export default function DealInfoDialog({ onClose, endsAt }: DealInfoDialogProps) {
  return (
    <Dialog open onClose={onClose} title="About this deal" size="sm">
      <Body>
        <p>
          Ends in <DealCountdown endsAt={endsAt} />
        </p>
        <ul>
          {conditions.map((condition) => (
            <li key={condition}>{condition}</li>
          ))}
        </ul>
      </Body>
    </Dialog>
  );
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  font-size: ${fontSize.sm};
  line-height: ${lineHeight.normal};

  & > p,
  & > ul {
    margin: 0;
  }

  & > ul {
    padding-left: ${spacing.lg};
  }

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;
