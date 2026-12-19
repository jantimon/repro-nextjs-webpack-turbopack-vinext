import Link from "next/link";
import { styled } from "@yak/react";
import { type CategoryId, getCategory, guides } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  lineHeight,
  radius,
  spacing,
} from "@example/theme";
import { buyingAdvice } from "./categoryContent";

type CategoryBuyingGuideProps = { categoryId: CategoryId };

export function CategoryBuyingGuide({ categoryId }: CategoryBuyingGuideProps) {
  const sections = buyingAdvice[categoryId];
  const category = getCategory(categoryId);
  const fullGuide = guides.find((guide) => guide.category === categoryId);
  if (!category || sections.length === 0) {
    return null;
  }

  return (
    <Article aria-labelledby="buying-advice">
      <h2 id="buying-advice">Buying advice: {category.name.toLowerCase()}</h2>
      <Sections>
        {sections.map((section, index) => (
          <section key={section.heading}>
            <Step aria-hidden>{index + 1}</Step>
            <h3>{section.heading}</h3>
            <p>{section.text}</p>
          </section>
        ))}
      </Sections>
      {fullGuide && (
        <p>
          More detail in our guide <Link href={`/guides/${fullGuide.slug}`}>{fullGuide.title}</Link>{" "}
          ({fullGuide.readingMinutes} min read).
        </p>
      )}
    </Article>
  );
}

const Article = styled.article`
  display: grid;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};
  border-top: 1px solid ${colors.border};
  line-height: ${lineHeight.normal};

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & a {
    ${focusRing};
    color: ${colors.primary};
    text-decoration: underline;
  }
`;

const Sections = styled.div`
  display: grid;
  gap: ${spacing.xl};

  & h3 {
    margin-block: ${spacing.sm} ${spacing.xs};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  }
`;

const Step = styled.span`
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: ${radius.pill};
  background: ${colors.primarySubtle};
  color: ${colors.primary};
  font-weight: ${fontWeight.bold};
`;
