import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Accordion, DefinitionList, Dialog } from "@example/ui";
import { warrantyClaimSteps, warrantyTerms } from "./productMedia";

type WarrantyDialogProps = { onClose: () => void; brand: string; years: number };

const LEGAL_YEARS = 2;

export default function WarrantyDialog({ onClose, brand, years }: WarrantyDialogProps) {
  const extended = years > LEGAL_YEARS;
  const terms = [
    {
      term: "Length",
      value: extended
        ? `${pluralize(years, "year", "years")}: two legal years plus ${years - LEGAL_YEARS} from ${brand}`
        : `${pluralize(years, "year", "years")} (legal warranty)`,
    },
    ...warrantyTerms.map((item) => ({ term: item.label, value: item.value })),
  ];

  return (
    <Dialog open onClose={onClose} title="Warranty terms">
      <Body>
        <section aria-labelledby="warranty-terms">
          <h3 id="warranty-terms">What is covered</h3>
          <DefinitionList items={terms} />
        </section>
        <section aria-labelledby="warranty-claim">
          <h3 id="warranty-claim">How to make a claim</h3>
          <Accordion
            defaultOpenId={warrantyClaimSteps[0]?.id}
            items={warrantyClaimSteps.map((step, index) => ({
              id: step.id,
              title: `${index + 1}. ${step.title}`,
              content: step.text,
            }))}
          />
        </section>
        <Fineprint>
          Your statutory rights stay the same. The {brand} warranty applies in addition to them.
        </Fineprint>
      </Body>
    </Dialog>
  );
}

const Body = styled.div`
  display: grid;
  gap: ${spacing.xl};
  font-size: ${fontSize.sm};

  & h3 {
    margin-bottom: ${spacing.sm};
    font-size: ${fontSize.md};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    gap: ${spacing.xxl};
    font-size: ${fontSize.md};
  }
`;

const Fineprint = styled.p`
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};
`;
