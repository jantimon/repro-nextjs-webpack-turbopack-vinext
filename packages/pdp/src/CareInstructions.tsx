import { useState } from "react";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  resetButton,
  spacing,
  truncate,
} from "@example/theme";
import { CareIcon } from "./CareIcon";
import { LazyCareGuideDialog } from "./LazyCareGuideDialog";
import type { CareSymbol } from "./productDetails";

const careLabels: Record<CareSymbol, string> = {
  wash30: "Machine wash at 30 °C",
  handWash: "Hand wash only",
  noBleach: "Do not bleach",
  noTumbleDry: "Do not tumble dry",
  noIron: "Do not iron",
  airDry: "Dry flat in the shade",
};

export function CareInstructions({ symbols }: { symbols: CareSymbol[] }) {
  const [guideOpen, setGuideOpen] = useState(false);
  return (
    <>
      <List>
        {symbols.map((symbol) => (
          <Item key={symbol}>
            <CareIcon symbol={symbol} />
            <span>{careLabels[symbol]}</span>
          </Item>
        ))}
      </List>
      <GuideButton type="button" aria-haspopup="dialog" onClick={() => setGuideOpen(true)}>
        All care symbols
      </GuideButton>
      {guideOpen && (
        <LazyCareGuideDialog productSymbols={symbols} onClose={() => setGuideOpen(false)} />
      )}
    </>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.sm};

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr;
  }
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};

  & > span {
    ${truncate};
  }
`;

const GuideButton = styled.button`
  ${resetButton};
  ${focusRing};
  margin-top: ${spacing.md};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  text-decoration: underline;
`;
