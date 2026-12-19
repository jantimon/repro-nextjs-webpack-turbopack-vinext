import Link from "next/link";
import { styled } from "@yak/react";
import { brands } from "@example/data";
import { colors, focusRing, fontSize, fontWeight } from "@example/theme";

type BrandNameProps = { brand: string };

export function BrandName({ brand }: BrandNameProps) {
  const known = brands.find((item) => item.name === brand);
  if (!known) {
    return <span>{brand}</span>;
  }

  return <Anchor href={`/brand/${known.slug}`}>{known.name}</Anchor>;
}

const Anchor = styled(Link)`
  ${focusRing};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
  letter-spacing: 0.04em;
  text-decoration: none;
  text-transform: uppercase;

  &:hover {
    color: ${colors.primary};
    text-decoration: underline;
  }
`;
