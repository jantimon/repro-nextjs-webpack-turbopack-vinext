import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Avatar } from "@example/ui";
import type { StoreDetails } from "./storeDetails";

type StoreTeamProps = { store: StoreDetails };

export function StoreTeam({ store }: StoreTeamProps) {
  return (
    <section aria-labelledby="store-team-title">
      <h2 id="store-team-title">Meet the team</h2>
      <List>
        {store.team.map((member) => (
          <li key={member.name}>
            <Avatar name={member.name} />
            <Person>
              <strong>{member.name}</strong>
              <span>{member.role}</span>
              <span>Ask me about: {member.specialties.join(", ")}</span>
            </Person>
          </li>
        ))}
      </List>
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing.md};

  li {
    display: flex;
    gap: ${spacing.md};
    align-items: flex-start;
  }

  ${breakpoints.md} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const Person = styled.div`
  display: grid;
  gap: ${spacing.xxs};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }
`;
