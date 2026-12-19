import { styled } from "@yak/react";
import { colors, fontSize, spacing, visuallyHidden } from "@example/theme";

type ClubBenefitListProps = { benefits: string[]; newBenefits?: string[] };

export function ClubBenefitList({ benefits, newBenefits = [] }: ClubBenefitListProps) {
  return (
    <List>
      {benefits.map((benefit) => (
        <li key={benefit}>
          <Tick aria-hidden="true">✓</Tick>
          {benefit}
          {newBenefits.includes(benefit) && <span> (new at this level)</span>}
        </li>
      ))}
    </List>
  );
}

const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: ${fontSize.sm};

  & > li {
    display: flex;
    gap: ${spacing.sm};
  }

  & > li > span {
    ${visuallyHidden};
  }
`;

const Tick = styled.span`
  flex-shrink: 0;
  color: ${colors.success};
  font-weight: 700;
`;
