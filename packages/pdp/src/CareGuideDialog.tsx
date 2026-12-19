import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { DefinitionList, Dialog } from "@example/ui";
import { CareIcon } from "./CareIcon";
import type { CareSymbol } from "./productDetails";
import { careSymbols } from "./productMedia";

type CareGuideDialogProps = { onClose: () => void; productSymbols: CareSymbol[] };

export default function CareGuideDialog({ onClose, productSymbols }: CareGuideDialogProps) {
  const ordered = [
    ...careSymbols.filter((info) => productSymbols.includes(info.symbol)),
    ...careSymbols.filter((info) => !productSymbols.includes(info.symbol)),
  ];

  return (
    <Dialog open onClose={onClose} title="Care symbols explained">
      <Intro>
        Symbols that apply to this product come first. Follow them and the fabric keeps its
        waterproofing and shape for years.
      </Intro>
      <DefinitionList
        items={ordered.map((info) => ({
          term: (
            <Term>
              <CareIcon symbol={info.symbol} />
              <span>
                {info.title}
                {productSymbols.includes(info.symbol) && <small>This product</small>}
              </span>
            </Term>
          ),
          value: info.text,
        }))}
      />
    </Dialog>
  );
}

const Intro = styled.p`
  margin-bottom: ${spacing.lg};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    font-size: ${fontSize.md};
  }
`;

const Term = styled.span`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  font-weight: ${fontWeight.medium};

  & small {
    display: block;
    color: ${colors.primary};
    font-size: ${fontSize.xs};
  }
`;
