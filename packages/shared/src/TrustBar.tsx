import { useState } from "react";
import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Grid } from "@example/ui";
import { LazyTrustDetailsDialog } from "./LazyTrustDetailsDialog";

const trustFacts = [
  { value: "4.7 / 5", label: "from 12,480 shop reviews", opensDetails: true },
  { value: "Card, wallet, invoice", label: "pay the way you like" },
  { value: "30 days", label: "free returns, 100 days for Club members" },
];

export function TrustBar() {
  const [detailsOpen, setDetailsOpen] = useState(false);
  return (
    <>
      <Grid $columns={3} $gap="md" aria-label="Why customers trust us">
        {trustFacts.map((fact) => (
          <Fact key={fact.value}>
            {fact.opensDetails ? (
              <Value>
                <button type="button" aria-haspopup="dialog" onClick={() => setDetailsOpen(true)}>
                  {fact.value}
                </button>
              </Value>
            ) : (
              <Value>{fact.value}</Value>
            )}
            <span>{fact.label}</span>
          </Fact>
        ))}
      </Grid>
      {detailsOpen && <LazyTrustDetailsDialog onClose={() => setDetailsOpen(false)} />}
    </>
  );
}

const Fact = styled.p`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  padding: ${spacing.md} ${spacing.lg};
  border-left: 3px solid ${colors.primary};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;

const Value = styled.strong`
  color: ${colors.text};
  font-size: ${fontSize.lg};
  font-weight: ${fontWeight.bold};

  & > button {
    padding: 0;
    border: 0;
    background: none;
    color: ${colors.primary};
    font: inherit;
    text-decoration: underline dotted;
    text-underline-offset: 4px;
    cursor: pointer;
  }
`;
