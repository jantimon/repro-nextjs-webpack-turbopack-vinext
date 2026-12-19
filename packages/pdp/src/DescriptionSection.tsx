import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, lineHeight, spacing, truncate } from "@example/theme";
import { ReadMore } from "./ReadMore";

type DescriptionSectionProps = { summary: string; paragraphs: string[] };

export function DescriptionSection({ summary, paragraphs }: DescriptionSectionProps) {
  return (
    <Body>
      <Lead title={summary}>{summary}</Lead>
      <ReadMore>
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </ReadMore>
    </Body>
  );
}

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};
  line-height: ${lineHeight.normal};

  ${breakpoints.md} {
    gap: ${spacing.lg};
    font-size: ${fontSize.md};
  }
`;

const Lead = styled.p`
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.medium};

  ${breakpoints.md} {
    ${truncate};
  }
`;
