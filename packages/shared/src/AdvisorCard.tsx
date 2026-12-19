import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, motion, spacing } from "@example/theme";
import { Avatar, Card } from "@example/ui";

type AdvisorCardProps = {
  name: string;
  specialty: string;
  languages: string[];
  store: string;
};

export function AdvisorCard({ name, specialty, languages, store }: AdvisorCardProps) {
  return (
    <Card $interactive>
      <Body>
        <Avatar name={name} />
        <div>
          <h3>{name}</h3>
          <p>{specialty}</p>
          <Meta>
            Speaks {languages.join(", ")} · {store} store
          </Meta>
        </div>
      </Body>
    </Card>
  );
}

const Body = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  transition: transform ${motion.normal};

  & h3 {
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  & p {
    color: ${colors.text};
    font-size: ${fontSize.sm};
  }

  ${Card}:hover & {
    transform: translateY(-2px);
  }
`;

const Meta = styled.span`
  display: block;
  margin-top: ${spacing.xs};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
