import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { styled } from "@yak/react";
import { fontSize, spacing } from "@example/theme";
import { Drawer } from "@example/ui";
import { FooterSocialLinks } from "./FooterSocialLinks";
import { Logo } from "./Logo";
import { MobileMenuLevel } from "./MobileMenuLevel";
import { navigation } from "./navigation";
import { WishlistLink } from "./WishlistLink";

const serviceLinks = [
  { label: "Stores and opening hours", href: "/stores" },
  { label: "Help and contact", href: "/help" },
  { label: "Gear rental", href: "/rental" },
];

export default function MobileMenuDrawer({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const activeId = typeof router.query.category === "string" ? router.query.category : undefined;

  useEffect(() => {
    router.events.on("routeChangeStart", onClose);
    return () => router.events.off("routeChangeStart", onClose);
  }, [router.events, onClose]);

  return (
    <Drawer
      open
      onClose={onClose}
      title="Menu"
      side="left"
      footer={
        <ServiceList>
          <li>
            <WishlistLink />
          </li>
          {serviceLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
          <li>
            <FooterSocialLinks />
          </li>
        </ServiceList>
      }
    >
      <Logo />
      <MobileMenuLevel entries={navigation} activeId={activeId} />
    </Drawer>
  );
}

const ServiceList = styled.ul`
  display: grid;
  gap: ${spacing.sm};
  font-size: ${fontSize.sm};
`;
