import { type FormEvent, useState } from "react";
import { css, styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { Button } from "@example/ui";

const maxLength = 300;

export function AskQuestionForm({ productSlug }: { productSlug: string }) {
  const [question, setQuestion] = useState("");
  const [sent, setSent] = useState(false);
  const length = question.trim().length;
  const tooLong = length > maxLength;
  const fieldId = `ask-${productSlug}`;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (length >= 10 && !tooLong) {
      setSent(true);
      setQuestion("");
    }
  };

  if (sent) {
    return (
      <p role="status">
        Thanks! We will email you as soon as someone answers your question.{" "}
        <button type="button" onClick={() => setSent(false)}>
          Ask another question
        </button>
      </p>
    );
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor={fieldId}>Ask a question about this product</label>
      <Field
        id={fieldId}
        rows={4}
        value={question}
        placeholder="For example: does it fit in a 40 l pack?"
        aria-describedby={`${fieldId}-count`}
        aria-invalid={tooLong}
        $invalid={tooLong}
        onChange={(event) => setQuestion(event.target.value)}
      />
      <Count id={`${fieldId}-count`} $over={tooLong}>
        {length} / {maxLength}
      </Count>
      <Button type="submit" disabled={length < 10 || tooLong}>
        Send question
      </Button>
    </form>
  );
}

const Field = styled.textarea<{ $invalid: boolean }>`
  ${focusRing};
  display: block;
  width: 100%;
  margin-top: ${spacing.xs};
  padding: ${spacing.sm};
  border: 1px solid ${({ $invalid }) => ($invalid ? colors.danger : colors.borderStrong)};
  border-radius: ${radius.sm};
  font: inherit;
  resize: vertical;
`;

const Count = styled.p<{ $over: boolean }>`
  margin-block: ${spacing.xs} ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
  text-align: right;

  ${({ $over }) =>
    $over &&
    css`
      color: ${colors.danger};
      font-weight: ${fontWeight.bold};
    `}
`;
