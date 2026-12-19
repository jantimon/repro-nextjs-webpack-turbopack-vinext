import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, fontSize, fontWeight, lineHeight, spacing } from "@example/theme";
import { Carousel } from "@example/ui";
import { getProductExtras } from "./productExtras";
import { TechnologyCard } from "./TechnologyCard";

type TechnologyExplainerProps = { product: Product };

export function TechnologyExplainer({ product }: TechnologyExplainerProps) {
  const { technologies } = getProductExtras(product);
  if (technologies.length === 0) {
    return null;
  }
  const intro =
    technologies.length === 1
      ? `One technology makes the ${product.name} work the way it does.`
      : `${technologies.length} technologies make the ${product.name} work the way it does.`;

  return (
    <Section aria-labelledby="technology-heading">
      <Header>
        <h2 id="technology-heading">Technologies in this product</h2>
        <p>{intro}</p>
      </Header>
      <Carousel label="Technologies" itemWidth="260px">
        {technologies.map((technology) => (
          <TechnologyCard key={technology.id} technology={technology} />
        ))}
      </Carousel>
    </Section>
  );
}

const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  margin-block: ${spacing.xxl};

  ${breakpoints.lg} {
    margin-block: ${spacing.xxxl};
  }
`;

const Header = styled.header`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  line-height: ${lineHeight.normal};

  & > h2 {
    font-size: ${fontSize.lg};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    & > h2 {
      font-size: ${fontSize.xl};
    }
  }
`;
