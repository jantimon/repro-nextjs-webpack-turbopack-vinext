import { useState } from "react";
import { css, styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  fontWeight,
  radius,
  spacing,
} from "@example/theme";
import { Avatar, Button, Stack } from "@example/ui";
import { advisorHours } from "./helpContent";
import { LazyCallbackDialog } from "./LazyCallbackDialog";
import { OpeningHours } from "./OpeningHours";

const ADVISOR_NAME = "Ines Moreau";
const PHONE = "0555 018 400";

export function ContactCard() {
  const phoneHref = `tel:${PHONE.replace(/\s/g, "")}`;
  const [callbackOpen, setCallbackOpen] = useState(false);

  return (
    <Wrapper>
      <Stack $gap="md" $rowFrom="md" $align="center">
        <Avatar name={ADVISOR_NAME} size="md" />
        <div>
          <strong>{ADVISOR_NAME}</strong>
          <p>Gear advisor, 12 years on the trail</p>
        </div>
      </Stack>
      <Stack $gap="sm" $rowFrom="md">
        <Channel href={phoneHref} $primary>
          Call {PHONE}
        </Channel>
        <Channel href="/help" $primary={false}>
          Start a chat
        </Channel>
        <Button variant="ghost" onClick={() => setCallbackOpen(true)}>
          Call me back
        </Button>
      </Stack>
      <OpeningHours hours={advisorHours} />
      {callbackOpen && <LazyCallbackDialog onClose={() => setCallbackOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding: ${spacing.lg};
  border-radius: ${radius.md};
  background: ${colors.primarySubtle};

  ${breakpoints.lg} {
    padding: ${spacing.xl};
  }
`;

const Channel = styled.a<{ $primary: boolean }>`
  ${focusRing};
  display: inline-flex;
  justify-content: center;
  padding: ${spacing.sm} ${spacing.lg};
  border: 1px solid ${colors.primary};
  border-radius: ${radius.pill};
  color: ${colors.primary};
  font-size: ${fontSize.sm};
  font-weight: ${fontWeight.bold};

  ${({ $primary }) =>
    $primary &&
    css`
      background: ${colors.primary};
      color: ${colors.textInverse};
    `}
`;
