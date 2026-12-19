import { styled } from "@yak/react";
import { type CategoryId, guides } from "@example/data";
import { GuideTeaser } from "@example/product";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";

export function BuyingAdvice({ category }: { category: CategoryId }) {
  const matching = guides.filter((guide) => guide.category === category);
  const others = guides.filter((guide) => guide.category !== category);
  const shown = [...matching, ...others].slice(0, 3);

  return (
    <Advice aria-labelledby="advice-title">
      <h2 id="advice-title">Buying advice</h2>
      <ul>
        {shown.map((guide, index) => (
          <li key={guide.id}>
            <GuideTeaser guide={guide} compact={index > 0} />
          </li>
        ))}
      </ul>
    </Advice>
  );
}

const Advice = styled.section`
  margin-block: ${spacing.xxxl};

  & > h2 {
    margin-bottom: ${spacing.lg};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > ul {
    display: grid;
    gap: ${spacing.lg};
  }

  ${breakpoints.md} {
    & > ul {
      grid-template-columns: 2fr 1fr 1fr;
    }
  }
`;
