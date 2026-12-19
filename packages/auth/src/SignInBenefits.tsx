import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, fontWeight, spacing } from "@example/theme";
import { Icon } from "@example/ui";
import { signInBenefits } from "./authContent";

type SignInBenefitsProps = { title?: string };

export function SignInBenefits({ title = "Why sign in?" }: SignInBenefitsProps) {
  return (
    <section aria-labelledby="sign-in-benefits">
      <h2 id="sign-in-benefits">{title}</h2>
      <List>
        {signInBenefits.map((benefit) => (
          <li key={benefit.title}>
            <Icon name={benefit.icon} size={24} />
            <div>
              <strong>{benefit.title}</strong>
              <p>{benefit.text}</p>
            </div>
          </li>
        ))}
      </List>
    </section>
  );
}

const List = styled.ul`
  display: grid;
  gap: ${spacing.lg};
  margin-top: ${spacing.lg};

  li {
    display: flex;
    gap: ${spacing.md};
    color: ${colors.primary};
  }

  strong {
    color: ${colors.text};
    font-weight: ${fontWeight.bold};
  }

  p {
    margin: ${spacing.xxs} 0 0;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }

  ${breakpoints.sm} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  ${breakpoints.md} {
    grid-template-columns: 1fr;
  }
`;
