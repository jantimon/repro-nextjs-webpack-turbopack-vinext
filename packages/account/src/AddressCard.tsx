import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, resetButton, spacing } from "@example/theme";
import { Badge, Card, Icon, IconButton } from "@example/ui";
import type { Address } from "./accountData";
import { AddressBlock } from "./AddressBlock";

type AddressCardProps = {
  address: Address;
  isDefaultDelivery: boolean;
  isDefaultBilling: boolean;
  onEdit: () => void;
  onDelete: () => void;
};

export function AddressCard({
  address,
  isDefaultDelivery,
  isDefaultBilling,
  onEdit,
  onDelete,
}: AddressCardProps) {
  const [confirming, setConfirming] = useState(false);
  const isDefault = isDefaultDelivery || isDefaultBilling;

  return (
    <Card>
      {isDefault && (
        <Badges>
          {isDefaultDelivery && <Badge tone="success">Default delivery</Badge>}
          {isDefaultBilling && <Badge tone="accent">Default billing</Badge>}
        </Badges>
      )}
      <AddressBlock address={address} />
      <Actions $confirming={confirming}>
        {confirming ? (
          <>
            <span>Delete this address?</span>
            <PlainButton type="button" onClick={onDelete}>
              Delete
            </PlainButton>
            <PlainButton type="button" onClick={() => setConfirming(false)}>
              Keep
            </PlainButton>
          </>
        ) : (
          <>
            <PlainButton type="button" onClick={onEdit}>
              Edit
            </PlainButton>
            <IconButton
              icon={<Icon name="trash" />}
              label={`Delete address ${address.street}`}
              size="sm"
              disabled={isDefault}
              onClick={() => setConfirming(true)}
            />
          </>
        )}
      </Actions>
    </Card>
  );
}

const Badges = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.xs};
  margin-bottom: ${spacing.sm};
`;

const Actions = styled.div<{ $confirming: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.sm};
  margin-top: auto;
  padding-top: ${spacing.md};
  font-size: ${fontSize.sm};

  ${({ $confirming }) =>
    $confirming &&
    css`
      justify-content: flex-start;
      color: ${colors.danger};
      font-weight: ${fontWeight.bold};
    `}
`;

const PlainButton = styled.button`
  ${resetButton};
  ${focusRing};
  color: ${colors.primary};
  font-weight: ${fontWeight.bold};
  text-decoration: underline;
`;
