import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { type UseCase, getProductExtras } from "./productExtras";

type UseCaseGalleryProps = { product: Product };

const sceneColors: Record<UseCase["tone"], { sky: string; ground: string }> = {
  pine: { sky: colors.successSubtle, ground: colors.success },
  sky: { sky: colors.primarySubtle, ground: colors.primary },
  stone: { sky: colors.surfaceRaised, ground: colors.borderStrong },
};

export function UseCaseGallery({ product }: UseCaseGalleryProps) {
  const { useCases } = getProductExtras(product);
  if (useCases.length === 0) {
    return null;
  }
  return (
    <Section aria-labelledby="use-cases-heading">
      <h2 id="use-cases-heading">Where it shines</h2>
      <Scenes>
        {useCases.map((useCase, index) => (
          <li key={useCase.title}>
            <figure>
              <Scene
                role="img"
                aria-label={`${product.name}: ${useCase.title}`}
                $tone={useCase.tone}
                $wide={index === 0}
              />
              <figcaption>
                <strong>{useCase.title}</strong>
                <span>{useCase.caption}</span>
              </figcaption>
            </figure>
          </li>
        ))}
      </Scenes>
    </Section>
  );
}

const Section = styled.section`
  margin-block: ${spacing.xxl};

  & > h2 {
    margin-bottom: ${spacing.lg};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }
`;

const Scenes = styled.ul`
  display: grid;
  gap: ${spacing.md};

  & figcaption {
    display: flex;
    flex-direction: column;
    margin-top: ${spacing.sm};
    font-size: ${fontSize.sm};
  }

  & figcaption > span {
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    grid-template-columns: 2fr 1fr 1fr;
    gap: ${spacing.lg};
  }
`;

const Scene = styled.div<{ $tone: UseCase["tone"]; $wide: boolean }>`
  aspect-ratio: ${({ $wide }) => ($wide ? "16 / 9" : "4 / 3")};
  border-radius: ${radius.md};
  background: linear-gradient(
    to bottom,
    ${({ $tone }) => sceneColors[$tone].sky} 60%,
    ${({ $tone }) => sceneColors[$tone].ground} 60%
  );

  ${breakpoints.md} {
    aspect-ratio: 3 / 4;
  }
`;
