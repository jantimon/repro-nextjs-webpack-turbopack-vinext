import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import { colors, focusRing, fontSize, spacing } from "@example/theme";
import { Button, Icon } from "@example/ui";
import { LazyReturnPolicyDialog } from "./LazyReturnPolicyDialog";

type ReturnPolicyNoteProps = { compact?: boolean };

export function ReturnPolicyNote({ compact = false }: ReturnPolicyNoteProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <>
      <Note href="/help/returns">
        <Icon name="check" size={18} />
        <span>
          <strong>30-day returns</strong>
          {!compact && " · free in any store or by post, even for used items in good condition"}
        </span>
      </Note>
      <Button variant="ghost" size="sm" onClick={() => setDetailsOpen(true)}>
        Details
      </Button>
      {detailsOpen && <LazyReturnPolicyDialog onClose={() => setDetailsOpen(false)} />}
    </>
  );
}

const Note = styled(Link)`
  ${focusRing};
  display: inline-flex;
  align-items: flex-start;
  gap: ${spacing.xs};
  color: ${colors.text};
  font-size: ${fontSize.sm};
  text-decoration: none;

  & svg {
    flex-shrink: 0;
    color: ${colors.success};
  }

  &:hover strong {
    text-decoration: underline;
  }
`;
