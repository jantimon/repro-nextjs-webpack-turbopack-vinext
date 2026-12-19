import type { GetStaticPaths, GetStaticProps } from "next";
import {
  getStore,
  StoreContact,
  StoreEvents,
  StoreGettingThere,
  StoreHero,
  StoreHoursTable,
  StoreServices,
  StoreStockHighlights,
  StoreTeam,
  stores,
} from "@example/service";
import {
  BackToTop,
  FeedbackPrompt,
  LocalEvents,
  LoyaltyTeaser,
  PageHeading,
  RentalTeaser,
  RepairServiceTeaser,
} from "@example/shared";

type StorePageProps = { id: string };

export default function StorePage({ id }: StorePageProps) {
  const store = getStore(id);
  if (!store) {
    return null;
  }
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Our stores", href: "/stores" },
    { label: store.name },
  ];

  return (
    <>
      <PageHeading title={`Cairnline ${store.name}`} breadcrumbs={breadcrumbs} hideTitle />
      <StoreHero store={store} />
      <StoreContact store={store} />
      <StoreHoursTable store={store} />
      <StoreServices store={store} />
      <StoreEvents store={store} />
      <StoreStockHighlights store={store} />
      <StoreTeam store={store} />
      <StoreGettingThere store={store} />
      <RentalTeaser />
      <RepairServiceTeaser />
      <LocalEvents />
      <LoyaltyTeaser />
      <FeedbackPrompt pageName="store" />
      <BackToTop />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: stores.map((store) => ({ params: { id: store.id } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<StorePageProps> = ({ params }) => ({
  props: { id: String(params?.id) },
});
