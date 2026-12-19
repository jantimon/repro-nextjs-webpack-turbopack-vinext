import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, fontSize, lineHeight, spacing } from "@example/theme";
import { Dialog, Notice } from "@example/ui";
import type { ServiceAddon } from "./serviceData";

type ServiceInfoDialogProps = { onClose: () => void; addon: ServiceAddon };

const includedEverywhere = [
  "Booked with your order, no extra paperwork",
  "Valid in every Cairnline store and by post",
  "Cancel within 30 days for a full refund",
];

export default function ServiceInfoDialog({ onClose, addon }: ServiceInfoDialogProps) {
  return (
    <Dialog open onClose={onClose} title={addon.name} size="sm">
      <Content>
        <p>{addon.description}</p>
        <ul>
          {includedEverywhere.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <Notice tone="success" title={`${formatPrice(addon.price)} once`}>
          Charged with this order. You find the service in your account under Orders.
        </Notice>
      </Content>
    </Dialog>
  );
}

const Content = styled.div`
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
