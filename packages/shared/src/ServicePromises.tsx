import { styled } from "@yak/react";
import { breakpoints, spacing } from "@example/theme";
import { Grid, Stack } from "@example/ui";
import { servicePromises } from "./helpContent";
import { ServicePromiseItem } from "./ServicePromiseItem";

export function ServicePromises() {
  return (
    <Wrapper aria-labelledby="service-promises-title">
      <Stack $gap="lg">
        <h2 id="service-promises-title">Why shop with us</h2>
        <Grid $columns={4} $gap="lg">
          {servicePromises.map((promise) => (
            <ServicePromiseItem
              key={promise.title}
              icon={promise.icon}
              title={promise.title}
              text={promise.text}
            />
          ))}
        </Grid>
      </Stack>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  padding-block: ${spacing.xl};

  ${breakpoints.md} {
    padding-block: ${spacing.xxxl};
  }
`;
