import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, motion, radius, spacing } from "@example/theme";
import { Card } from "@example/ui";
import type { Technology } from "./productExtras";

export function TechnologyCard({ technology }: { technology: Technology }) {
  return (
    <Card>
      <Diagram aria-label={`${technology.name}: ${technology.layers.join(", ")}`}>
        {technology.layers.map((layer, index) => (
          <Layer key={layer} $depth={index}>
            {layer}
          </Layer>
        ))}
      </Diagram>
      <h3>{technology.name}</h3>
      <p>{technology.summary}</p>
    </Card>
  );
}

const Diagram = styled.ol`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  margin-bottom: ${spacing.md};

  & + h3 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & ~ p {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;

const Layer = styled.li<{ $depth: number }>`
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${radius.sm};
  background: ${({ $depth }) => ($depth === 0 ? colors.primarySubtle : colors.surfaceRaised)};
  font-size: ${fontSize.xs};
  transition: transform ${motion.normal};

  ${Card}:hover & {
    transform: translateX(${({ $depth }) => `${$depth * 6}px`});
  }
`;
