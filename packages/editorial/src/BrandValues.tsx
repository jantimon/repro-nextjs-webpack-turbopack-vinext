import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { EcoScore, SustainabilityTag } from "@example/product";
import { getBrandContent } from "./editorialContent";

type BrandValuesProps = { brandSlug: string };

export function BrandValues({ brandSlug }: BrandValuesProps) {
  const values = getBrandContent(brandSlug)?.values;
  if (!values) {
    return null;
  }
  const recycledPercent = Math.round(values.recycledShare * 100);

  return (
    <section aria-labelledby="brand-values-title">
      <h2 id="brand-values-title">What the brand stands for</h2>
      <List>
        <Value>
          <strong>{values.repairYears} years</strong>
          <span>Spare parts and repairs after purchase</span>
        </Value>
        <Value>
          <strong>{recycledPercent}%</strong>
          <span>Recycled or bio-based materials across the range</span>
          {recycledPercent >= 50 && <SustainabilityTag />}
        </Value>
        <Value>
          <strong>{values.fairStitch ? "Fair Stitch member" : "Own code of conduct"}</strong>
          <span>Audited sewing partners</span>
        </Value>
        <Value>
          <strong>Eco score</strong>
          <EcoScore score={values.ecoScore} />
        </Value>
      </List>
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.md};
  margin: ${spacing.lg} 0 0;
  padding: 0;
  list-style: none;

  ${breakpoints.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const Value = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.xs};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.successSubtle};

  & > strong {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  & > span {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
