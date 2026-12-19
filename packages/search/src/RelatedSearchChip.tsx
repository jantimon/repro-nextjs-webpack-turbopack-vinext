import { styled } from "@yak/react";
import { truncate } from "@example/theme";
import { Chip } from "@example/ui";

type RelatedSearchChipProps = { query: string };

export function RelatedSearchChip({ query }: RelatedSearchChipProps) {
  return (
    <Item>
      <Chip href={`/search?q=${encodeURIComponent(query)}`}>{query}</Chip>
    </Item>
  );
}

const Item = styled.li`
  ${truncate};
  flex-shrink: 0;
  max-width: 240px;
`;
