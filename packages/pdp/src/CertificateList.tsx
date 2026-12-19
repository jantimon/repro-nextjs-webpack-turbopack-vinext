import { styled } from "@yak/react";
import type { Product } from "@example/data";
import { colors, fontSize, fontWeight, radius, spacing, truncate } from "@example/theme";
import { Tooltip } from "@example/ui";
import { getProductExtras } from "./productExtras";

type CertificateListProps = { product: Product };

export function CertificateList({ product }: CertificateListProps) {
  const { certificates } = getProductExtras(product);
  if (certificates.length === 0) {
    return null;
  }
  return (
    <section aria-labelledby="certificates-heading">
      <h2 id="certificates-heading">Certificates</h2>
      <List>
        {certificates.map((certificate) => (
          <li key={certificate.name}>
            <Tooltip content={certificate.explanation}>
              <Seal aria-hidden="true">{certificate.mark}</Seal>
            </Tooltip>
            <span>{certificate.name}</span>
          </li>
        ))}
      </List>
    </section>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin-top: ${spacing.md};
  font-size: ${fontSize.sm};

  & > li {
    display: flex;
    align-items: center;
    gap: ${spacing.sm};
  }

  & > li > span:last-child {
    ${truncate};
  }
`;

const Seal = styled.span`
  display: grid;
  place-items: center;
  width: 40px;
  aspect-ratio: 1;
  border: 2px solid ${colors.success};
  border-radius: ${radius.pill};
  color: ${colors.success};
  font-size: ${fontSize.xs};
  font-weight: ${fontWeight.bold};
`;
