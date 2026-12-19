import { useState } from "react";
import { styled } from "@yak/react";
import type { Product } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  resetButton,
  spacing,
} from "@example/theme";
import { Icon } from "@example/ui";
import { LazyRepairBookingDialog } from "./LazyRepairBookingDialog";
import { getProductDetails } from "./productDetails";

export function RepairInfo({ product }: { product: Product }) {
  const { sparePartsYears } = getProductDetails(product);
  const [bookingOpen, setBookingOpen] = useState(false);
  return (
    <Teaser aria-labelledby="repair-title">
      <Icon name="store" size={32} />
      <div>
        <h2 id="repair-title">Repair instead of replace</h2>
        <p>
          Our workshop fixes zips, seams and poles, usually within two weeks.
          {sparePartsYears > 0
            ? ` ${product.brand} keeps spare parts for this product for ${sparePartsYears} years.`
            : " For safety reasons this product cannot be repaired."}
        </p>
      </div>
      {sparePartsYears > 0 && (
        <RepairButton type="button" aria-haspopup="dialog" onClick={() => setBookingOpen(true)}>
          Book a repair
        </RepairButton>
      )}
      {bookingOpen && (
        <LazyRepairBookingDialog productName={product.name} onClose={() => setBookingOpen(false)} />
      )}
    </Teaser>
  );
}

const Teaser = styled.section`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.accentSubtle};
  font-size: ${fontSize.sm};

  & > svg {
    color: ${colors.accent};
  }

  & h2 {
    margin-bottom: ${spacing.xs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: auto 1fr auto;
    align-items: center;
    gap: ${spacing.xl};
    padding: ${spacing.xl};
  }
`;

const RepairButton = styled.button`
  ${resetButton};
  ${focusRing};
  justify-self: start;
  color: ${colors.accent};
  font-weight: ${fontWeight.bold};
  white-space: nowrap;

  &:hover {
    text-decoration: underline;
  }
`;
