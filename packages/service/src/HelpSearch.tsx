import Link from "next/link";
import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Chip, TextField } from "@example/ui";
import { helpTopics, popularQuestions } from "./helpArticles";

function findArticles(query: string) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .filter((word) => word.length > 2);
  if (words.length === 0) {
    return [];
  }
  return helpTopics.flatMap((topic) =>
    topic.sections
      .filter((section) => {
        const text = `${topic.title} ${section.heading} ${section.body}`.toLowerCase();
        return words.some((word) => text.includes(word));
      })
      .map((section) => ({ topic, section })),
  );
}

export function HelpSearch() {
  const [query, setQuery] = useState("");
  const results = findArticles(query).slice(0, 5);
  const searching = query.trim().length > 2;

  return (
    <Panel role="search">
      <h2>How can we help?</h2>
      <TextField
        label="Search help articles"
        hideLabel
        type="search"
        placeholder="e.g. return label, invoice, broken zip"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {searching ? (
        <Results aria-live="polite">
          {results.length === 0 && (
            <li>No articles found. Try another word or contact us below.</li>
          )}
          {results.map(({ topic, section }) => (
            <li key={`${topic.id}-${section.heading}`}>
              <Link href={`/help/${topic.id}`}>
                {topic.title}: {section.heading}
              </Link>
            </li>
          ))}
        </Results>
      ) : (
        <div>
          <p>Popular questions</p>
          {popularQuestions.map((question) => (
            <Chip key={question} onClick={() => setQuery(question)}>
              {question}
            </Chip>
          ))}
        </div>
      )}
    </Panel>
  );
}

const Panel = styled.section`
  display: grid;
  gap: ${spacing.md};
  padding: ${spacing.xl} ${spacing.lg};
  border-radius: ${radius.lg};
  background: ${colors.primarySubtle};

  h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  > div {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: ${spacing.xs};
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    padding: ${spacing.xxl};
  }
`;

const Results = styled.ul`
  display: grid;
  gap: ${spacing.xs};

  a {
    ${focusRing};
    color: ${colors.primary};
    font-weight: ${fontWeight.medium};
  }
`;
