import {
  AccountGreeting,
  AccountLayout,
  AccountOverviewCards,
  ClubPointsCard,
  RecentOrders,
  ReviewReminder,
} from "@example/account";
import {
  AppTeaser,
  BackToTop,
  ClubPriceBanner,
  FeedbackPrompt,
  HelpTeaser,
  LocalEvents,
  PageHeading,
  RecentlyViewed,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Your account" }];

export default function AccountPage() {
  return (
    <>
      <PageHeading title="Your account" breadcrumbs={breadcrumbs} />
      <AccountLayout current="overview">
        <AccountGreeting />
        <AccountOverviewCards />
        <RecentOrders />
        <ClubPointsCard />
        <ReviewReminder />
      </AccountLayout>
      <RecentlyViewed />
      <HelpTeaser topic="delivery" />
      <FeedbackPrompt pageName="account" />
      <BackToTop />
      <AppTeaser />
      <ClubPriceBanner />
      <LocalEvents />
    </>
  );
}
