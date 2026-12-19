import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, lineHeight, spacing } from "@example/theme";

type PullQuoteProps = { quote: string; attribution?: string };

export function PullQuote({ quote, attribution }: PullQuoteProps) {
  return (
    <Figure>
      <blockquote>
        <p>{quote}</p>
      </blockquote>
      {attribution && <figcaption>{attribution}</figcaption>}
    </Figure>
  );
}

const Figure = styled.figure`
  margin: ${spacing.lg} 0;
  padding-left: ${spacing.lg};
  border-left: 4px solid ${colors.primary};

  & blockquote {
    margin: 0;
    color: ${colors.text};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.medium};
    line-height: ${lineHeight.tight};
  }

  & figcaption {
    margin-top: ${spacing.sm};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  & figcaption::before {
    content: "— ";
  }

  ${breakpoints.md} {
    margin-inline: -${spacing.xxl} 0;
    padding-left: ${spacing.xl};

    & blockquote {
      font-size: ${fontSize.xxl};
    }
  }
`;
