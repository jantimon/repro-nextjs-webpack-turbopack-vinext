import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Button, Dialog, Table } from "@example/ui";
import {
  customer,
  formatDate,
  getAddress,
  getOrderSubtotal,
  getOrderTotal,
  type Order,
} from "./accountData";

type InvoiceDialogProps = {
  onClose: () => void;
  order: Order;
};

const columns = [
  { key: "item", label: "Item" },
  { key: "quantity", label: "Qty", align: "end" as const },
  { key: "unit", label: "Unit price", align: "end" as const },
  { key: "total", label: "Total", align: "end" as const },
];

export default function InvoiceDialog({ onClose, order }: InvoiceDialogProps) {
  const billing = getAddress(order.billingAddressId);
  const rows = [
    ...order.lines.map((line) => ({
      item: `${line.brand} ${line.name}`,
      quantity: line.quantity,
      unit: formatPrice(line.price),
      total: formatPrice(line.price * line.quantity),
    })),
    { item: "Subtotal", quantity: "", unit: "", total: formatPrice(getOrderSubtotal(order)) },
    { item: "Delivery", quantity: "", unit: "", total: formatPrice(order.deliveryFee) },
    ...(order.voucher > 0
      ? [{ item: "Voucher", quantity: "", unit: "", total: `−${formatPrice(order.voucher)}` }]
      : []),
    { item: "Total incl. VAT", quantity: "", unit: "", total: formatPrice(getOrderTotal(order)) },
  ];

  return (
    <Dialog open onClose={onClose} title={`Invoice for ${order.number}`} size="lg">
      <Meta>
        <div>
          <dt>Invoice date</dt>
          <dd>{formatDate(order.placedAt)}</dd>
        </div>
        <div>
          <dt>Billed to</dt>
          <dd>{billing ? `${billing.name}, ${billing.town}` : customer.lastName}</dd>
        </div>
        <div>
          <dt>Customer email</dt>
          <dd>{customer.email}</dd>
        </div>
      </Meta>
      <Table caption={`Items in order ${order.number}`} columns={columns} rows={rows} zebra />
      <Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
        <Button onClick={() => window.print()}>Print or save as PDF</Button>
      </Footer>
    </Dialog>
  );
}

const Meta = styled.dl`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${spacing.sm};
  margin: 0 0 ${spacing.lg};

  dt {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  dd {
    margin: 0;
    color: ${colors.text};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ${spacing.lg};
  }
`;

const Footer = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: ${spacing.sm};
  margin-top: ${spacing.lg};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: flex-end;
  }
`;
