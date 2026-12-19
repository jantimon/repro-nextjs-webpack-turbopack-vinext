import {
  AccountLayout,
  MyQuestionsList,
  MyReviewsList,
  ReviewPointsNote,
  ToReviewList,
} from "@example/account";
import { FeedbackPrompt, HelpTeaser, PageHeading } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Account", href: "/account" },
  { label: "Your reviews" },
];

export default function AccountReviewsPage() {
  return (
    <>
      <PageHeading title="Your reviews" breadcrumbs={breadcrumbs} />
      <AccountLayout current="reviews">
        <ReviewPointsNote />
        <ToReviewList />
        <MyReviewsList />
        <MyQuestionsList />
      </AccountLayout>
      <HelpTeaser topic="shopping" />
      <FeedbackPrompt pageName="account reviews" />
    </>
  );
}
