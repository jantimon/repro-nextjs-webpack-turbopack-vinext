import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { fontSize, fontWeight, spacing } from "@example/theme";
import { Accordion } from "@example/ui";
import { getProductDetails } from "./productDetails";

export function ProductFaq({ product }: { product: Product }) {
  const { faq } = getProductDetails(product);
  if (faq.length === 0) {
    return null;
  }
  const items = faq.map((entry) => ({
    id: entry.id,
    title: entry.question,
    content: entry.answer,
  }));
  return (
    <Faq id="faq" aria-labelledby="faq-title">
      <h2 id="faq-title">Frequently asked questions</h2>
      <Accordion items={items} defaultOpenId={faq[0].id} />
      <p>
        No answer here? <a href="#questions">Ask the community</a>
      </p>
    </Faq>
  );
}

const Faq = styled.section`
  max-width: 880px;
  margin-block: ${spacing.xxxl};

  & > h2 {
    margin-bottom: ${spacing.lg};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    margin-top: ${spacing.md};
    font-size: ${fontSize.sm};
  }

  & a {
    text-decoration: underline;
  }
`;
