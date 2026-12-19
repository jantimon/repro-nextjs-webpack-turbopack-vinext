import { styled } from "@yak/react";
import { breakpoints, fontSize, fontWeight, spacing } from "@example/theme";
import { Carousel } from "@example/ui";
import { CustomerQuote } from "./CustomerQuote";
import { customerQuotes } from "./sectionContent";

export function CustomerQuotes() {
  const average =
    customerQuotes.reduce((sum, quote) => sum + quote.rating, 0) / customerQuotes.length;

  return (
    <Wrapper aria-labelledby="customer-quotes-title">
      <Header>
        <h2 id="customer-quotes-title">What our customers say</h2>
        <p>
          {average.toFixed(1)} out of 5 from {customerQuotes.length} recent store and online orders
        </p>
      </Header>
      <Carousel label="Customer quotes" itemWidth="280px">
        {customerQuotes.map((quote) => (
          <CustomerQuote
            key={quote.name}
            name={quote.name}
            place={quote.place}
            rating={quote.rating}
            text={quote.text}
          />
        ))}
      </Carousel>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-block: ${spacing.xl};

  ${breakpoints.md} {
    padding-block: ${spacing.xxl};
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xs};

  & > h2 {
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  & > p {
    font-size: ${fontSize.sm};
  }

  ${breakpoints.md} {
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
  }
`;
