import { useState } from "react";
import { styled } from "@yak/react";
import { type AppliedCode, LazyVoucherDialog } from "@example/cart";
import { colors, focusRing, fontSize, fontWeight, resetButton, spacing } from "@example/theme";

type VoucherEntryProps = {
  applied: AppliedCode[];
  onApply: (entry: AppliedCode) => void;
  onRemove: (code: string) => void;
};

export function VoucherEntry({ applied, onApply, onRemove }: VoucherEntryProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Trigger type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        {applied.length > 0 ? "Manage vouchers and gift cards" : "Add voucher or gift card"}
      </Trigger>
      {open && (
        <LazyVoucherDialog
          applied={applied}
          onApply={(entry) => {
            onApply(entry);
            return null;
          }}
          onRemove={onRemove}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

const Trigger = styled.button`
  ${resetButton};
  ${focusRing};
  align-self: flex-start;
  padding-block: ${spacing.xs};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover {
    color: ${colors.primaryHover};
  }
`;
