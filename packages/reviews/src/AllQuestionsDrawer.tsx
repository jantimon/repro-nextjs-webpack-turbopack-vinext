import { useState } from "react";
import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { colors, fontSize, spacing, truncate } from "@example/theme";
import { Drawer, TextField } from "@example/ui";
import { QuestionItem } from "./QuestionItem";
import { getQuestionsFor } from "./reviewData";

type AllQuestionsDrawerProps = { onClose: () => void; productSlug: string };

export default function AllQuestionsDrawer({ onClose, productSlug }: AllQuestionsDrawerProps) {
  const [query, setQuery] = useState("");
  const questions = getQuestionsFor(productSlug);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = questions.filter((question) => {
    const haystack = [question.text, ...question.answers.map((answer) => answer.text)]
      .join(" ")
      .toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  return (
    <Drawer open onClose={onClose} title={`All questions (${questions.length})`}>
      <TextField
        label="Search questions and answers"
        type="search"
        value={query}
        placeholder="e.g. waterproof, size, weight"
        onChange={(event) => setQuery(event.target.value)}
      />
      <Count aria-live="polite">
        {words.length > 0
          ? `${pluralize(matches.length, "question", "questions")} match “${query.trim()}”`
          : pluralize(questions.length, "question", "questions")}
      </Count>
      {matches.length > 0 ? (
        <List>
          {matches.map((question) => (
            <QuestionItem key={question.id} question={question} />
          ))}
        </List>
      ) : (
        <p>No question matches. Try fewer words, or ask your own on the product page.</p>
      )}
    </Drawer>
  );
}

const Count = styled.p`
  ${truncate};
  margin-block: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const List = styled.ul`
  border-top: 1px solid ${colors.border};
`;
