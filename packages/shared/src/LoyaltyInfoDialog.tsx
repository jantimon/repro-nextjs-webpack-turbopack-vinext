import { styled } from "@yak/react";
import { formatPrice } from "@example/data";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Accordion, DefinitionList, Dialog } from "@example/ui";

type LoyaltyInfoDialogProps = { onClose: () => void };

const levels = [
  { name: "Trail", from: 0, perks: "1 point per euro, 100-day returns" },
  { name: "Ridge", from: 1000, perks: "1.5 points per euro, free repairs on our own brands" },
  { name: "Summit", from: 3000, perks: "2 points per euro, early access to every sale" },
];

const faq = [
  {
    id: "earn",
    title: "When do I get my points?",
    content: "Points appear in your account once the return window of an order has passed.",
  },
  {
    id: "redeem",
    title: "How do I use my points?",
    content: `Every 500 points become a ${formatPrice(1000)} voucher. You can use it online and in every store.`,
  },
  {
    id: "expire",
    title: "Do points expire?",
    content: "Points are valid for three years. We remind you by email a month before they expire.",
  },
  {
    id: "level",
    title: "How long do I keep my level?",
    content:
      "Your level is based on what you spent in the last 12 months and checked every January.",
  },
];

export default function LoyaltyInfoDialog({ onClose }: LoyaltyInfoDialogProps) {
  return (
    <Dialog open onClose={onClose} title="How the Cairnline Club works" size="md">
      <Layout>
        <section aria-labelledby="club-levels">
          <Subtitle id="club-levels">Club levels</Subtitle>
          <DefinitionList
            items={levels.map((level) => ({
              term: (
                <>
                  <strong>{level.name}</strong>
                  <br />
                  {level.from === 0
                    ? "From your first order"
                    : `From ${formatPrice(level.from * 100)} a year`}
                </>
              ),
              value: level.perks,
            }))}
          />
        </section>
        <section aria-labelledby="club-faq">
          <Subtitle id="club-faq">Questions</Subtitle>
          <Accordion items={faq} defaultOpenId="earn" />
        </section>
      </Layout>
    </Dialog>
  );
}

const Layout = styled.div`
  display: grid;
  gap: ${spacing.xl};
  color: ${colors.text};
  font-size: ${fontSize.sm};

  ${breakpoints.md} {
    gap: ${spacing.xxl};
  }
`;

const Subtitle = styled.h3`
  margin: 0 0 ${spacing.sm};
  color: ${colors.primary};
  font-size: ${fontSize.md};
  font-weight: ${fontWeight.bold};
`;
