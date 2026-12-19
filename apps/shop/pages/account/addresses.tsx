import { AccountLayout, AddressBook, DefaultAddressNote } from "@example/account";
import { BackToTop, PageHeading } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Your account", href: "/account" },
  { label: "Addresses" },
];

export default function AccountAddressesPage() {
  return (
    <>
      <PageHeading title="Addresses" breadcrumbs={breadcrumbs} />
      <AccountLayout current="addresses">
        <DefaultAddressNote />
        <AddressBook />
      </AccountLayout>
      <BackToTop />
    </>
  );
}
