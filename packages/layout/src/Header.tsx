import Link from "next/link";
import { styled } from "@yak/react";
import {
  breakpoints,
  colors,
  focusRing,
  fontSize,
  pagePadding,
  radius,
  spacing,
  zIndex,
} from "@example/theme";
import { Icon } from "@example/ui";
import { HeaderActions } from "./HeaderActions";
import { HeaderSearchButton } from "./HeaderSearchButton";
import { Logo } from "./Logo";
import { MainNav } from "./MainNav";
import { MenuButton } from "./MenuButton";
import { UspBar } from "./UspBar";

export function Header() {
  return (
    <Bar>
      <UspBar />
      <Top>
        <MenuButton />
        <Logo />
        <HeaderSearchButton />
        <StoreLink href="/stores">
          <Icon name="store" size={18} />
          Stores
        </StoreLink>
        <HeaderActions />
      </Top>
      <MainNav />
    </Bar>
  );
}

const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: ${zIndex.sticky};
  background: ${colors.surface};
  border-bottom: 1px solid ${colors.border};
`;

const Top = styled.div`
  ${pagePadding};
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  height: 56px;

  ${breakpoints.md} {
    gap: ${spacing.lg};
    height: 64px;
  }
`;

const StoreLink = styled(Link)`
  ${focusRing};
  display: none;
  align-items: center;
  gap: ${spacing.xs};
  padding: ${spacing.xs} ${spacing.sm};
  border-radius: ${radius.sm};
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.text};
  }

  ${breakpoints.xl} {
    display: inline-flex;
  }
`;
