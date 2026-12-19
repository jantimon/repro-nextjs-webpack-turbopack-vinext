import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  resetButton,
  spacing,
} from "@example/theme";
import { CareInstructions } from "./CareInstructions";
import { LazyMaterialInfoDialog } from "./LazyMaterialInfoDialog";
import { MaterialRow } from "./MaterialRow";
import { getProductDetails } from "./productDetails";
import { SustainabilityNote } from "./SustainabilityNote";

export function MaterialsSection({ product }: { product: Product }) {
  const { materials, certificates, care } = getProductDetails(product);
  const [infoOpen, setInfoOpen] = useState(false);
  const recycledShare = materials
    .filter((material) => material.recycled)
    .reduce((sum, material) => sum + material.share, 0);

  return (
    <Columns>
      <div>
        <h3>Materials</h3>
        <ul>
          {materials.map((material) => (
            <MaterialRow key={material.part} material={material} />
          ))}
        </ul>
        <SustainabilityNote recycledShare={recycledShare} certificates={certificates} />
        <InfoButton type="button" aria-haspopup="dialog" onClick={() => setInfoOpen(true)}>
          About the materials
        </InfoButton>
        {infoOpen && (
          <LazyMaterialInfoDialog
            materials={materials}
            certificates={certificates}
            onClose={() => setInfoOpen(false)}
          />
        )}
      </div>
      <div>
        <h3>Care</h3>
        <CareInstructions symbols={care} />
      </div>
    </Columns>
  );
}

const Columns = styled.div`
  display: grid;
  gap: ${spacing.xxl};

  & h3 {
    margin-bottom: ${spacing.md};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & ul {
    display: flex;
    flex-direction: column;
    gap: ${spacing.md};
  }

  ${breakpoints.md} {
    grid-template-columns: 3fr 2fr;
  }
`;

const InfoButton = styled.button`
  ${resetButton};
  ${focusRing};
  margin-top: ${spacing.md};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
`;
