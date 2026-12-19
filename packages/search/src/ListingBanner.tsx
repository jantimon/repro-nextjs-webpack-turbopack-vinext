import { styled } from "@yak/react";
import type { Guide } from "@example/data";
import { GuideTeaser } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing, surface } from "@example/theme";

type ListingBannerProps = { guide: Guide };

export function ListingBanner({ guide }: ListingBannerProps) {
  return (
    <Banner aria-label="Buying advice">
      <p>Not sure which one to pick? Our guide helps.</p>
      <GuideTeaser guide={guide} />
    </Banner>
  );
}

const Banner = styled.aside`
  ${surface};
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.lg};

  & > p {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr 2fr;
    align-items: center;
    padding: ${spacing.xl};

    & > p {
      font-size: ${fontSize.xl};
    }
  }
`;
