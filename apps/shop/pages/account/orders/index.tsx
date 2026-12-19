import { useState } from "react";
import {
  AccountLayout,
  filterOrders,
  getOrderYear,
  OrderFilters,
  OrderList,
  OrderSearch,
  OrdersEmpty,
  orders,
  type OrderStatus,
} from "@example/account";
import { BackToTop, HelpfulLinks, HelpTeaser, PageHeading, ReturnsPromise } from "@example/shared";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Your account", href: "/account" },
  { label: "Orders" },
];

const years = [...new Set(orders.map(getOrderYear))].sort((first, second) => second - first);

export default function AccountOrdersPage() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [status, setStatus] = useState<OrderStatus | "all">("all");
  const visibleOrders = filterOrders(orders, { query, year, status });

  return (
    <>
      <PageHeading title="Orders" breadcrumbs={breadcrumbs} count={orders.length} />
      <AccountLayout current="orders">
        {orders.length === 0 ? (
          <OrdersEmpty />
        ) : (
          <>
            <OrderSearch value={query} onChange={setQuery} resultCount={visibleOrders.length} />
            <OrderFilters
              years={years}
              year={year}
              onYearChange={setYear}
              status={status}
              onStatusChange={setStatus}
            />
            <OrderList orders={visibleOrders} />
          </>
        )}
      </AccountLayout>
      <HelpTeaser topic="returns" />
      <BackToTop />
      <ReturnsPromise />
      <HelpfulLinks />
    </>
  );
}
