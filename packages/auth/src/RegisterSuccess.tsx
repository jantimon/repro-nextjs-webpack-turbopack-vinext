import { styled } from "@yak/react";
import { breakpoints, colors, fontSize, spacing } from "@example/theme";
import { Illustration, LinkButton } from "@example/ui";
import { registerNextSteps } from "./authContent";

type RegisterSuccessProps = { firstName: string };

export function RegisterSuccess({ firstName }: RegisterSuccessProps) {
  return (
    <Wrapper aria-live="polite">
      <Illustration name="compass" size={140} />
      <div>
        <h2>Welcome to Cairnline, {firstName}</h2>
        <p>Your account is ready. Here is what to do next:</p>
        <Steps>
          {registerNextSteps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <span>{step.text}</span>
            </li>
          ))}
        </Steps>
        <LinkButton href="/">Start shopping</LinkButton>
      </div>
    </Wrapper>
  );
}

const Wrapper = styled.section`
  display: grid;
  justify-items: center;
  gap: ${spacing.xl};
  padding: ${spacing.xxl} ${spacing.lg};
  text-align: center;

  p {
    color: ${colors.textMuted};
  }

  ${breakpoints.md} {
    grid-template-columns: auto minmax(0, 1fr);
    justify-items: start;
    max-width: 720px;
    margin-inline: auto;
    text-align: start;
  }
`;

const Steps = styled.ol`
  display: grid;
  gap: ${spacing.md};
  margin-block: ${spacing.lg};
  padding-left: ${spacing.lg};
  text-align: start;

  span {
    display: block;
    color: ${colors.textMuted};
    font-size: ${fontSize.sm};
  }
`;
