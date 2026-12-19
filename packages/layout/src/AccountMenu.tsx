import { styled } from "@yak/react";
import { colors, focusRing, fontSize, fontWeight, resetButton, spacing } from "@example/theme";
import { Avatar, Divider, Popover, TextLink } from "@example/ui";

type AccountMenuProps = { onClose: () => void; firstName: string; onSignOut: () => void };

const accountLinks = [
  { label: "Orders and returns", href: "/account/orders" },
  { label: "Wishlist and trip lists", href: "/wishlist" },
  { label: "Your reviews", href: "/account/reviews" },
  { label: "Addresses", href: "/account/addresses" },
  { label: "Settings", href: "/account/settings" },
];

export default function AccountMenu({ onClose, firstName, onSignOut }: AccountMenuProps) {
  return (
    <Popover
      label={`Account menu for ${firstName}`}
      align="end"
      defaultOpen
      onClose={onClose}
      trigger={<Avatar name={firstName} size="sm" />}
    >
      <Menu>
        <header>
          <Avatar name={firstName} />
          <div>
            <strong>Hi {firstName}</strong>
            <span>Trail club member · 1,240 points</span>
          </div>
        </header>
        <ul>
          {accountLinks.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
        <Divider />
        <SignOut
          type="button"
          onClick={() => {
            onSignOut();
            onClose();
          }}
        >
          Sign out
        </SignOut>
      </Menu>
    </Popover>
  );
}

const Menu = styled.div`
  display: grid;
  gap: ${spacing.md};
  min-width: 240px;
  padding: ${spacing.md};

  header {
    display: flex;
    align-items: center;
    gap: ${spacing.sm};
  }

  header div {
    display: grid;
  }

  strong {
    font-weight: ${fontWeight.bold};
  }

  span {
    color: ${colors.textMuted};
    font-size: ${fontSize.xs};
  }

  ul {
    display: grid;
    gap: ${spacing.sm};
    font-size: ${fontSize.sm};
  }
`;

const SignOut = styled.button`
  ${resetButton};
  ${focusRing};
  justify-self: start;
  color: ${colors.textMuted};
  font-size: ${fontSize.sm};

  &:hover {
    color: ${colors.danger};
  }
`;
