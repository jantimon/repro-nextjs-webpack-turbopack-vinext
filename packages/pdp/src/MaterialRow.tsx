import { styled } from "@yak/react";
import { colors, fontSize, radius, spacing } from "@example/theme";
import type { Material } from "./productDetails";

export function MaterialRow({ material }: { material: Material }) {
  return (
    <Row>
      <span>
        {material.part}: {material.name}
        {material.recycled && " (recycled)"}
      </span>
      <span>{material.share} %</span>
      <span aria-hidden>
        <Fill $share={material.share} $recycled={material.recycled} />
      </span>
    </Row>
  );
}

const Row = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: ${spacing.xs} ${spacing.md};
  font-size: ${fontSize.sm};

  & > span:nth-child(2) {
    color: ${colors.textMuted};
    font-variant-numeric: tabular-nums;
  }

  & > span:nth-child(3) {
    grid-column: 1 / -1;
    height: 6px;
    overflow: hidden;
    border-radius: ${radius.pill};
    background: ${colors.surfaceRaised};
    box-shadow: inset 0 0 0 1px ${colors.border};
  }
`;

const Fill = styled.span<{ $share: number; $recycled: boolean }>`
  display: block;
  width: ${({ $share }) => `${$share}%`};
  height: 100%;
  background: ${({ $recycled }) => ($recycled ? colors.success : colors.primary)};
`;
