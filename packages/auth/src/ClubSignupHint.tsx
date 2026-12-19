import { useState } from "react";
import { css, styled } from "@yak/react";
import { colors, fontSize, spacing, surface } from "@example/theme";
import { Badge, Checkbox } from "@example/ui";
import { clubWelcomePoints } from "./authContent";

export function ClubSignupHint() {
  const [join, setJoin] = useState(true);

  return (
    <Box $active={join}>
      <Badge tone="accent">Trail club</Badge>
      <Checkbox
        label="Join the Cairnline trail club, free of charge"
        checked={join}
        onChange={setJoin}
      />
      <Preview>
        {join
          ? `You start with ${clubWelcomePoints} welcome points and earn 1 point per euro.`
          : "Members get club prices, free repairs on rental gear and early access to sales."}
      </Preview>
    </Box>
  );
}

const Box = styled.section<{ $active: boolean }>`
  ${surface};
  display: grid;
  justify-items: start;
  gap: ${spacing.sm};
  margin-top: ${spacing.xl};
  padding: ${spacing.lg};

  ${({ $active }) =>
    $active &&
    css`
      border-color: ${colors.accent};
      background: ${colors.accentSubtle};
    `}
`;

const Preview = styled.p`
  margin: 0;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};
`;
