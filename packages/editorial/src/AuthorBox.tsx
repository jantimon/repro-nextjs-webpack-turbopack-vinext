import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Avatar } from "@example/ui";
import { getAuthor, getGuideContent } from "./editorialContent";

type AuthorBoxProps = { name: string } | { guideSlug: string };

export function AuthorBox(props: AuthorBoxProps) {
  const name = "name" in props ? props.name : getGuideContent(props.guideSlug)?.author;
  const author = name ? getAuthor(name) : undefined;
  if (!author) {
    return null;
  }

  return (
    <Box aria-label={`About ${author.name}`}>
      <Avatar name={author.name} />
      <About>
        <strong>{author.name}</strong>
        <span>{author.role}</span>
        <p>{author.bio}</p>
      </About>
    </Box>
  );
}

const Box = styled.aside`
  display: flex;
  gap: ${spacing.md};
  max-width: 72ch;
  margin-block: ${spacing.xl};
  padding: ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.surfaceRaised};

  ${breakpoints.md} {
    gap: ${spacing.lg};
    padding: ${spacing.xl};
  }
`;

const About = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};

  & > strong {
    font-weight: ${fontWeight.bold};
  }

  & > span {
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  & > p {
    margin-top: ${spacing.xs};
  }
`;
