import { styled } from "@yak/react";
import { Rating } from "@example/product";
import {
  colors,
  fontSize,
  fontWeight,
  lineClamp2,
  lineHeight,
  spacing,
  surface,
} from "@example/theme";

type CustomerQuoteProps = {
  name: string;
  place: string;
  rating: number;
  text: string;
};

export function CustomerQuote({ name, place, rating, text }: CustomerQuoteProps) {
  return (
    <Figure>
      <Rating value={rating} />
      <blockquote>
        <p>“{text}”</p>
      </blockquote>
      <Caption>
        <strong>{name}</strong>, {place}
      </Caption>
    </Figure>
  );
}

const Figure = styled.figure`
  ${surface};
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  height: 100%;
  margin: 0;
  padding: ${spacing.lg};

  & p {
    ${lineClamp2};
    -webkit-line-clamp: 4;
    color: ${colors.text};
    line-height: ${lineHeight.normal};
  }
`;

const Caption = styled.figcaption`
  margin-top: auto;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  & > strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }
`;
