import { useState } from "react";
import {
  AuthLayout,
  ClubSignupHint,
  RegisterForm,
  RegisterSuccess,
  SignInBenefits,
} from "@example/auth";
import { AppTeaser, LoyaltyTeaser, PageHeading, TrustBar } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Account", href: "/account" },
  { label: "Create an account" },
];

export default function RegisterPage() {
  const [registeredName, setRegisteredName] = useState<string | null>(null);

  return (
    <>
      <PageHeading title="Create an account" breadcrumbs={breadcrumbs} />
      {registeredName !== null ? (
        <RegisterSuccess firstName={registeredName} />
      ) : (
        <AuthLayout
          aside={
            <>
              <SignInBenefits title="What you get" />
              <ClubSignupHint />
            </>
          }
        >
          <RegisterForm onRegistered={setRegisteredName} />
        </AuthLayout>
      )}
      <TrustBar />
      <LoyaltyTeaser />
      <AppTeaser />
    </>
  );
}
