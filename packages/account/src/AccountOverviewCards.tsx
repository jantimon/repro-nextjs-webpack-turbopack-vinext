import { styled } from "@yak/react";
import { pluralize } from "@example/data";
import { breakpoints, colors, fontSize, spacing, visuallyHidden } from "@example/theme";
import { Grid } from "@example/ui";
import { addresses, customer, isOpenOrder, orders } from "./accountData";
import { OverviewCard } from "./OverviewCard";

export function AccountOverviewCards() {
  const openOrders = orders.filter(isOpenOrder).length;
  const returns = orders.filter((order) => order.status === "returned").length;
  const returnable = orders.filter((order) => order.returnDaysLeft !== undefined).length;
  const pointsToGo = customer.nextClubLevel.points - customer.clubPoints;

  const cards = [
    {
      icon: "truck",
      title: "Orders",
      countLine:
        openOrders > 0
          ? `${pluralize(openOrders, "order", "orders")} on the way`
          : "All orders delivered",
      href: "/account/orders",
    },
    {
      icon: "chevronLeft",
      title: "Returns",
      countLine:
        returnable > 0
          ? `${pluralize(returnable, "order", "orders")} can still be returned`
          : pluralize(returns, "return", "returns"),
      href: "/account/orders",
    },
    {
      icon: "store",
      title: "Addresses",
      countLine: `${pluralize(addresses.length, "address", "addresses")} saved`,
      href: "/account/addresses",
    },
    {
      icon: "mountain",
      title: "Cairnline Club",
      countLine: `${customer.clubPoints.toLocaleString("en-GB")} points, ${pointsToGo} to ${customer.nextClubLevel.name}`,
      href: "/club",
    },
  ] as const;

  return (
    <Wrapper aria-labelledby="account-shortcuts">
      <Title id="account-shortcuts">Shortcuts</Title>
      <Grid $columns={4} $gap="md">
        {cards.map((card) => (
          <OverviewCard
            key={card.title}
            icon={card.icon}
            title={card.title}
            countLine={card.countLine}
            href={card.href}
          />
        ))}
      </Grid>
      <Footnote>
        Points are added 30 days after delivery, once the return window has closed.
      </Footnote>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.md};

  ${breakpoints.md} {
    gap: ${spacing.lg};
  }
`;

const Title = styled.h2`
  ${visuallyHidden};
`;

const Footnote = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.xs};

  ${breakpoints.md} {
    font-size: ${fontSize.sm};
  }
`;
