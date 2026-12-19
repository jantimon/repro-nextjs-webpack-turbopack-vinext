import {
  AccountLayout,
  DangerZone,
  LanguageSettings,
  NewsletterPreferences,
  PasswordSection,
  ProfileForm,
} from "@example/account";
import { FeedbackPrompt, PageHeading } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Your account", href: "/account" },
  { label: "Settings" },
];

export default function AccountSettingsPage() {
  return (
    <>
      <PageHeading title="Settings" breadcrumbs={breadcrumbs} />
      <AccountLayout current="settings">
        <ProfileForm />
        <PasswordSection />
        <NewsletterPreferences />
        <LanguageSettings />
        <DangerZone />
      </AccountLayout>
      <FeedbackPrompt pageName="settings" />
    </>
  );
}
