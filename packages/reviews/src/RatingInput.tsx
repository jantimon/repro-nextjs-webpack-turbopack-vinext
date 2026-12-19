import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, motion, visuallyHidden } from "@example/theme";

type RatingInputProps = { value: number; onChange: (value: number) => void; error?: string };

const labels = ["", "Poor", "Fair", "Good", "Very good", "Excellent"];

export function RatingInput({ value, onChange, error }: RatingInputProps) {
  const [preview, setPreview] = useState(0);
  const shown = preview || value;

  return (
    <fieldset onMouseLeave={() => setPreview(0)}>
      <legend>
        Your rating{shown > 0 && `: ${labels[shown]}`}
        {error && <span role="alert"> – {error}</span>}
      </legend>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star key={star} $filled={star <= shown} $preview={preview > 0}>
          <input
            type="radio"
            name="rating"
            value={star}
            checked={value === star}
            onChange={() => onChange(star)}
          />
          <span aria-hidden="true" onMouseEnter={() => setPreview(star)}>
            ★
          </span>
          <Label>{`${star} of 5 stars`}</Label>
        </Star>
      ))}
    </fieldset>
  );
}

const Star = styled.label<{ $filled: boolean; $preview: boolean }>`
  display: inline-block;
  color: ${({ $filled }) => ($filled ? colors.rating : colors.border)};
  font-size: ${fontSize.xxl};
  cursor: pointer;
  transition: color ${motion.fast};

  & > input {
    ${visuallyHidden};
  }

  & > input:focus-visible + span {
    outline: 2px solid ${colors.focus};
    outline-offset: 2px;
  }

  ${({ $preview }) =>
    $preview &&
    css`
      opacity: 0.8;
    `}
`;

const Label = styled.span`
  ${visuallyHidden};
`;
