import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Avatar, Badge } from "@example/ui";
import { customer } from "./accountData";

export function AccountGreeting() {
  const fullName = `${customer.firstName} ${customer.lastName}`;

  return (
    <Wrapper>
      <Avatar name={fullName} />
      <div>
        <h2>Hello {customer.firstName}</h2>
        <Meta>
          Member since {customer.memberSince}
          <Badge tone="accent">{customer.clubLevel} member</Badge>
        </Meta>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: flex;
  align-items: center;
  gap: ${spacing.md};

  h2 {
    margin: 0;
    color: ${colors.text};
    font-size: ${fontSize.xl};
    font-weight: ${fontWeight.bold};
  }

  ${breakpoints.md} {
    gap: ${spacing.lg};

    h2 {
      font-size: ${fontSize.xxl};
    }
  }
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.sm};
  margin: ${spacing.xxs} 0 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
