import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing, truncate } from "@example/theme";
import { Avatar } from "@example/ui";
import { formatReviewDate } from "./reviewData";

type ReviewAuthorProps = {
  name: string;
  date: string;
  verified: boolean;
};

export function ReviewAuthor({ name, date, verified }: ReviewAuthorProps) {
  return (
    <Author>
      <Avatar name={name} size="sm" />
      <div>
        <Name>{name}</Name>
        <Meta>
          <time dateTime={date}>{formatReviewDate(date)}</time>
          {verified && <Verified> · Verified purchase</Verified>}
        </Meta>
      </div>
    </Author>
  );
}

const Author = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  min-width: 0;
`;

const Name = styled.p`
  ${truncate};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.medium};
`;

const Meta = styled.p`
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;

const Verified = styled.span`
  color: ${colors.success};
`;
