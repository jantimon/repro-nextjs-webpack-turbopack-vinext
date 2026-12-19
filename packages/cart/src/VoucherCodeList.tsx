import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";
import { IconButton } from "@example/ui";
import type { AppliedCode } from "./voucherData";

type VoucherCodeListProps = {
  codes: AppliedCode[];
  onRemove: (code: string) => void;
};

export function VoucherCodeList({ codes, onRemove }: VoucherCodeListProps) {
  if (codes.length === 0) {
    return null;
  }
  return (
    <List aria-label="Applied codes">
      {codes.map((entry) => (
        <li key={entry.code}>
          <Label>
            <strong>{entry.label}</strong>
            {entry.code}
          </Label>
          <span>− {formatPrice(entry.amount)}</span>
          <IconButton
            size="sm"
            label={`Remove ${entry.label}`}
            icon="×"
            onClick={() => onRemove(entry.code)}
          />
        </li>
      ))}
    </List>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  margin: 0;
  padding: 0;
  list-style: none;

  & > li {
    display: flex;
    align-items: center;
    gap: ${spacing.sm};
    padding: ${spacing.xs} ${spacing.xs} ${spacing.xs} ${spacing.md};
    border-radius: ${radius.sm};
    background: ${colors.successSubtle};
    font-size: ${fontSize.sm};
    font-variant-numeric: tabular-nums;
  }
`;

const Label = styled.span`
  ${truncate};
  flex: 1;
  color: ${colors.textMuted};

  & > strong {
    margin-right: ${spacing.sm};
    color: ${colors.text};
    font-weight: ${fontWeight.medium};
  }
`;
