import type { ReactNode } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, surface } from "@example/theme";
import { TextLink } from "@example/ui";

type ReviewBlockProps = { title: string; changeHref: string; children: ReactNode };

export function ReviewBlock({ title, changeHref, children }: ReviewBlockProps) {
  return (
    <Block>
      <Top>
        <h3>{title}</h3>
        <TextLink href={changeHref}>Change</TextLink>
      </Top>
      {children}
    </Block>
  );
}

const Block = styled.section`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};
  padding: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > p {
    margin: 0;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${spacing.md};

  & > h3 {
    margin: 0;
    color: ${colors.text};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }
`;
