import Link from "next/link";
import { styled } from "@yak/react";
import { BrandLogo, BrandName } from "@example/product";
import { colors, focusRing, fontSize, spacing } from "@example/theme";

export function BrandLine({ brand }: { brand: string }) {
  return (
    <Line>
      <BrandLogo brand={brand} size="sm" />
      <BrandName brand={brand} />
      <Link href={`/search?q=${encodeURIComponent(brand)}`}>More from this brand</Link>
    </Line>
  );
}

const Line = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};

  & > a {
    ${focusRing};
    color: ${colors.primary};
    font-size: ${fontSize.sm};
    text-decoration: none;
  }

  & > a:hover {
    color: ${colors.primaryHover};
    text-decoration: underline;
  }
`;
