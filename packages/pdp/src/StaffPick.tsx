import { styled } from "@yak/react";
import { colors, fontSize, fontWeight, radius, spacing } from "@example/theme";
import { getStaffPick } from "./productExtras";

export function StaffPick({ productSlug }: { productSlug: string }) {
  const reason = getStaffPick(productSlug);
  if (!reason) {
    return null;
  }
  return (
    <Mark>
      <strong>Staff pick</strong>
      <span>{reason}</span>
    </Mark>
  );
}

const Mark = styled.p`
  display: flex;
  flex-direction: column;
  gap: ${spacing.xxs};
  padding: ${spacing.sm} ${spacing.md};
  border-left: 3px solid ${colors.accent};
  border-radius: ${radius.sm};
  background: ${colors.accentSubtle};
  font-size: ${fontSize.sm};

  & > strong {
    color: ${colors.accent};
    font-size: ${fontSize.xs};
    font-weight: ${fontWeight.bold};
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
`;
