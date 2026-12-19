import {
  AuthLayout,
  GuestCheckoutHint,
  SignInBenefits,
  SignInForm,
  SocialSignIn,
} from "@example/auth";
import { PageHeading, ServicePromises, TrustBar } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Account", href: "/account" },
  { label: "Sign in" },
];

export default function SignInPage() {
  return (
    <>
      <PageHeading title="Sign in" breadcrumbs={breadcrumbs} />
      <AuthLayout
        aside={
          <>
            <SignInBenefits />
            <GuestCheckoutHint />
          </>
        }
      >
        <SignInForm />
        <SocialSignIn />
      </AuthLayout>
      <TrustBar />
      <ServicePromises />
    </>
  );
}
