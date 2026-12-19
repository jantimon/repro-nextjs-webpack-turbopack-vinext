import { useState } from "react";
import { styled } from "@yak/react";
import { categories } from "@example/data";
import {
  breakpoints,
  colors,
  focusRing,
  fontWeight,
  pagePadding,
  resetButton,
  spacing,
} from "@example/theme";
import { FooterLegal } from "./FooterLegal";
import { FooterLinkColumn } from "./FooterLinkColumn";
import { FooterSocialLinks } from "./FooterSocialLinks";
import { LazyNewsletterDialog } from "./LazyNewsletterDialog";
import { PaymentMethods } from "./PaymentMethods";

const linkColumns = [
  {
    title: "Shop",
    links: categories.map((category) => ({ label: category.name, href: `/list/${category.id}` })),
  },
  {
    title: "Service",
    links: [
      { label: "Delivery & returns", href: "/help/delivery" },
      { label: "Repairs", href: "/help/repairs" },
      { label: "Gear rental", href: "/rental" },
      { label: "Gift cards", href: "/gift-cards" },
      { label: "Contact", href: "/help" },
    ],
  },
  {
    title: "Stores",
    links: [
      { label: "Find a store", href: "/stores" },
      { label: "Workshops & events", href: "/stores/events" },
      { label: "Boot fitting", href: "/stores/boot-fitting" },
    ],
  },
  {
    title: "Cairnline",
    links: [
      { label: "About us", href: "/about" },
      { label: "Careers", href: "/about/careers" },
      { label: "Repair before replace", href: "/about/repair" },
      { label: "Trail club", href: "/club" },
    ],
  },
];

export function Footer() {
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  return (
    <Wrapper>
      <Inner>
        <Columns>
          {linkColumns.map((column) => (
            <FooterLinkColumn key={column.title} title={column.title} links={column.links} />
          ))}
        </Columns>
        <Extras>
          <FooterSocialLinks />
          <NewsletterButton type="button" onClick={() => setNewsletterOpen(true)}>
            Newsletter
          </NewsletterButton>
          <PaymentMethods />
        </Extras>
        <FooterLegal />
      </Inner>
      {newsletterOpen && <LazyNewsletterDialog onClose={() => setNewsletterOpen(false)} />}
    </Wrapper>
  );
}

const Wrapper = styled.footer`
  margin-top: ${spacing.xxxl};
  padding-block: ${spacing.xl};
  background: ${colors.surface};
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    padding-block: ${spacing.xxl};
  }
`;

const Inner = styled.div`
  ${pagePadding};
  display: flex;
  flex-direction: column;
  gap: ${spacing.xl};
`;

const Columns = styled.div`
  display: grid;

  ${breakpoints.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${spacing.xl};
  }
`;

const Extras = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.lg};
  padding-top: ${spacing.xl};
  border-top: 1px solid ${colors.border};

  ${breakpoints.md} {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
`;

const NewsletterButton = styled.button`
  ${resetButton};
  ${focusRing};
  color: ${colors.primary};
  font-weight: ${fontWeight.medium};
  text-decoration: underline;
`;
