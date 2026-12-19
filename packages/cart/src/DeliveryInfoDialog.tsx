import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Dialog, Notice, Table } from "@example/ui";
import { expressDeliveryFee, freeDeliveryFrom, standardDeliveryFee } from "./serviceData";

type DeliveryInfoDialogProps = { onClose: () => void };

const columns = [
  { key: "method", label: "Delivery" },
  { key: "time", label: "Arrives" },
  { key: "carrier", label: "Carrier" },
  { key: "cost", label: "Cost", align: "end" as const },
];

const rows = [
  {
    method: "Standard",
    time: "1–3 working days",
    carrier: "Parcel service",
    cost: `${formatPrice(standardDeliveryFee)}, free from ${formatPrice(freeDeliveryFrom)}`,
  },
  {
    method: "Express",
    time: "Next working day, order by 6 pm",
    carrier: "Courier",
    cost: formatPrice(expressDeliveryFee),
  },
  {
    method: "Bulky items",
    time: "3–5 working days",
    carrier: "Freight, with a delivery slot",
    cost: formatPrice(2900),
  },
  { method: "Click & collect", time: "Ready in 2 hours", carrier: "Our stores", cost: "Free" },
];

export default function DeliveryInfoDialog({ onClose }: DeliveryInfoDialogProps) {
  return (
    <Dialog open onClose={onClose} title="Delivery times and costs" size="lg">
      <Layout>
        <Table caption="Delivery options within Velmora" columns={columns} rows={rows} zebra />
        <Notice tone="info" title="Items from partner warehouses">
          Some boots, kayaks and climbing walls ship directly from the maker. Their delivery time is
          shown on the product page and may be longer.
        </Notice>
        <Footnote>
          Working days are Monday to Friday. Orders placed on a public holiday leave our warehouse
          the next working day.
        </Footnote>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;

const Footnote = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
