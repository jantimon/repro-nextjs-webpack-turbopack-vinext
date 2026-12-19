import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, spacing } from "@example/theme";
import { Divider } from "@example/ui";

type WeekDividerProps = { label: string; count: number; isCurrent?: boolean };

export function WeekDivider({ label, count, isCurrent = false }: WeekDividerProps) {
  return (
    <Wrapper>
      <Divider label={label} />
      <p>
        {pluralize(count, "new product", "new products")}
        {isCurrent && " · just unpacked"}
      </p>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: grid;
  gap: ${spacing.xs};
  margin-block: ${spacing.lg} ${spacing.md};

  p {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
    text-align: center;
  }
`;
