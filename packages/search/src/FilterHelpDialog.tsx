import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { DefinitionList, Dialog } from "@example/ui";

const explanations: Record<string, { intro: string; terms: { term: string; value: string }[] }> = {
  Type: {
    intro: "What the product is made for. One product has exactly one type.",
    terms: [
      {
        term: "Fill power",
        value: "How much space 30 g of down fills. 700 and up is light and warm.",
      },
      {
        term: "Waterproof rating",
        value: "Water column in mm. From 10,000 mm a shell keeps out steady rain.",
      },
    ],
  },
  Price: {
    intro: "The price you pay today, including VAT and any running deal.",
    terms: [{ term: "Was price", value: "The lowest price of the last 30 days before the deal." }],
  },
  Brand: {
    intro: "Only brands with products in this list are shown.",
    terms: [{ term: "Count", value: "How many products of the brand match your other filters." }],
  },
  Colour: {
    intro: "The colour name the brand uses, grouped into close shades.",
    terms: [{ term: "Multi", value: "Two or more main colours of the same weight." }],
  },
  "Customer rating": {
    intro: "Average stars from verified buyers.",
    terms: [
      { term: "4 and up", value: "Products rated 4.0 stars or better by at least three buyers." },
    ],
  },
};

type FilterHelpDialogProps = { onClose: () => void; filterTitle: string };

export default function FilterHelpDialog({ onClose, filterTitle }: FilterHelpDialogProps) {
  const help = explanations[filterTitle];

  return (
    <Dialog open onClose={onClose} title={`About "${filterTitle}"`} size="sm">
      <Intro>
        {help?.intro ?? "This filter narrows the list to products with the value you pick."}
      </Intro>
      {help && (
        <Terms>
          <DefinitionList items={help.terms} dense />
        </Terms>
      )}
    </Dialog>
  );
}

const Intro = styled.p`
  margin-bottom: ${spacing.md};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Terms = styled.div`
  padding: ${spacing.md};
  border: 1px solid ${colors.border};

  ${breakpoints.md} {
    padding: ${spacing.lg};
  }
`;
