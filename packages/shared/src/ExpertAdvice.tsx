import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { LinkButton } from "@example/ui";
import { AdvisorCard } from "./AdvisorCard";
import { advisors } from "./sectionContent";

const MAX_ADVISORS = 3;

type ExpertAdviceProps = { topic?: string };

export function ExpertAdvice({ topic }: ExpertAdviceProps) {
  const matching = topic ? advisors.filter((advisor) => advisor.topics.includes(topic)) : [];
  const shown = [...matching, ...advisors.filter((advisor) => !matching.includes(advisor))].slice(
    0,
    MAX_ADVISORS,
  );

  return (
    <Wrapper aria-labelledby="expert-advice-title">
      <Header>
        <div>
          <h2 id="expert-advice-title">Talk to a gear expert</h2>
          <p>Free advice by phone, chat or in store. Our advisors use what they sell.</p>
        </div>
        <LinkButton href="/stores" variant="secondary">
          Book an appointment
        </LinkButton>
      </Header>
      <ul>
        {shown.map((advisor) => (
          <li key={advisor.name}>
            <AdvisorCard
              name={advisor.name}
              specialty={advisor.specialty}
              languages={advisor.languages}
              store={advisor.store}
            />
          </li>
        ))}
      </ul>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};

  & > ul {
    display: grid;
    gap: ${spacing.md};
    margin: 0;
    padding: 0;
    list-style: none;
  }

  ${breakpoints.md} {
    padding-block: ${spacing.xxl};

    & > ul {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: ${spacing.md};

  & h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
  }
`;
