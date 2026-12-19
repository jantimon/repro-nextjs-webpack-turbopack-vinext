import {
  ContactOptions,
  HelpSearch,
  HelpTopicGrid,
  ReturnsPortalTeaser,
  ServiceStatus,
  TopFaq,
} from "@example/service";
import {
  FeedbackPrompt,
  HelpfulLinks,
  PageHeading,
  PaymentOptions,
  ReturnsPromise,
  StoreFinderTeaser,
  TrustBar,
} from "@example/shared";

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Help centre" }];

export default function HelpPage() {
  return (
    <>
      <PageHeading title="Help centre" breadcrumbs={breadcrumbs} />
      <ServiceStatus />
      <HelpSearch />
      <HelpTopicGrid />
      <TopFaq />
      <ReturnsPortalTeaser />
      <ContactOptions />
      <TrustBar />
      <ReturnsPromise />
      <PaymentOptions />
      <StoreFinderTeaser />
      <HelpfulLinks />
      <FeedbackPrompt pageName="help" />
    </>
  );
}
