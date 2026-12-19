import { useState } from "react";
import { css, styled } from "@yak/react";
import { type Product, formatWeight, getProductsByCategory, pluralize } from "@example/data";
import { Price, ProductImage } from "@example/product";
import {
  breakpoints,
  colors,
  fontSize,
  fontWeight,
  lineClamp2,
  radius,
  spacing,
} from "@example/theme";
import { Drawer } from "@example/ui";
import { getProductDetails } from "./productDetails";
import { ProductStatsBar } from "./ProductStatsBar";
import { SpecGroup } from "./SpecGroup";
import { WeightComparison } from "./WeightComparison";

type SpecsCompareDrawerProps = { onClose: () => void; product: Product };

type Row = { label: string; values: string[] };

function compareRows(items: Product[]): Row[] {
  return [
    { label: "Brand", values: items.map((item) => item.brand) },
    { label: "Type", values: items.map((item) => item.subcategory) },
    { label: "Weight", values: items.map((item) => formatWeight(item.weightGrams)) },
    {
      label: "Colours",
      values: items.map((item) => pluralize(item.colors.length, "colour", "colours")),
    },
    { label: "Rating", values: items.map((item) => `${item.rating.toFixed(1)} of 5`) },
    { label: "Delivery", values: items.map((item) => pluralize(item.deliveryDays, "day", "days")) },
  ];
}

export default function SpecsCompareDrawer({ onClose, product }: SpecsCompareDrawerProps) {
  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const similar = getProductsByCategory(product.category)
    .filter((other) => other.slug !== product.slug)
    .sort(
      (first, second) =>
        Math.abs(first.price - product.price) - Math.abs(second.price - product.price),
    )
    .slice(0, 2);
  const items = [product, ...similar];
  const rows = compareRows(items).filter((row) => !onlyDifferences || new Set(row.values).size > 1);
  const { specs } = getProductDetails(product);

  return (
    <Drawer open onClose={onClose} title="Compare specs">
      <label>
        <input
          type="checkbox"
          checked={onlyDifferences}
          onChange={(event) => setOnlyDifferences(event.target.checked)}
        />{" "}
        Only show differences
      </label>
      <Columns $count={items.length}>
        {items.map((item, index) => (
          <Column key={item.slug} $current={index === 0}>
            <ProductImage category={item.category} name={item.name} />
            <h3>{item.name}</h3>
            <Price price={item.price} previousPrice={item.previousPrice} />
            <ProductStatsBar product={item} />
          </Column>
        ))}
      </Columns>
      <Table>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {row.values.map((value, index) => (
                <td key={items[index]?.slug}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
      <Details>
        <h3>All specs of the {product.name}</h3>
        {specs.map((group) => (
          <SpecGroup key={group.title} group={group} />
        ))}
        <WeightComparison product={product} />
      </Details>
    </Drawer>
  );
}

const Columns = styled.div<{ $count: number }>`
  display: grid;
  grid-template-columns: repeat(${({ $count }) => $count}, minmax(0, 1fr));
  gap: ${spacing.sm};
  margin-block: ${spacing.lg};

  ${breakpoints.md} {
    gap: ${spacing.md};
  }
`;

const Column = styled.div<{ $current: boolean }>`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  padding: ${spacing.sm};
  border: 1px solid ${colors.border};
  border-radius: ${radius.md};

  & > h3 {
    ${lineClamp2};
    font-size: ${fontSize.sm};
    font-weight: ${fontWeight.medium};
  }

  ${({ $current }) =>
    $current &&
    css`
      border-color: ${colors.primary};
      background: ${colors.primarySubtle};
    `}
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: ${fontSize.sm};

  & th,
  & td {
    padding: ${spacing.sm} ${spacing.xs};
    border-bottom: 1px solid ${colors.border};
    text-align: left;
    vertical-align: top;
  }

  & th {
    color: ${colors.textMuted};
    font-weight: ${fontWeight.regular};
  }
`;

const Details = styled.section`
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing.xl};

  & > h3 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    gap: ${spacing.xl};
  }
`;
