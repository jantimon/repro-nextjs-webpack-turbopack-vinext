import type { GetStaticPaths, GetStaticProps } from "next";
import {
  AccountLayout,
  getOrder,
  OrderAddresses,
  OrderHeader,
  OrderLineList,
  OrderTimeline,
  OrderTotals,
  orders,
  PaymentSummary,
  ShipmentCard,
} from "@example/account";
import {
  FeedbackPrompt,
  HelpTeaser,
  PageHeading,
  RecentlyViewed,
  RepairServiceTeaser,
  ReturnsPromise,
} from "@example/shared";

type OrderPageProps = { id: string };

export default function OrderPage({ id }: OrderPageProps) {
  const order = getOrder(id);
  if (!order) {
    return null;
  }
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Your account", href: "/account" },
    { label: "Orders", href: "/account/orders" },
    { label: order.number },
  ];

  return (
    <>
      <PageHeading title="Order" breadcrumbs={breadcrumbs} hideTitle />
      <AccountLayout current="orders">
        <OrderHeader order={order} />
        <OrderTimeline order={order} />
        {order.shipment && <ShipmentCard shipment={order.shipment} />}
        <OrderLineList order={order} />
        <OrderTotals order={order} />
        <OrderAddresses order={order} />
        <PaymentSummary order={order} />
      </AccountLayout>
      <RecentlyViewed />
      <HelpTeaser topic="delivery" />
      <FeedbackPrompt pageName="order" />
      <ReturnsPromise />
      <RepairServiceTeaser />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = () => ({
  paths: orders.map((order) => ({ params: { id: order.id } })),
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<OrderPageProps> = ({ params }) => ({
  props: { id: String(params?.id) },
});
