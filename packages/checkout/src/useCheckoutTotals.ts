import { type AppliedCode, getCartItems, getCartSubtotal } from "@example/cart";
import { useCart, useLocalStorage } from "@example/data";
import { type DeliveryMethodId, deliveryMethods, deliveryPrice } from "./checkoutData";

export function useCheckoutTotals() {
  const { lines } = useCart();
  const [codes, setCodes] = useLocalStorage<AppliedCode[]>("checkout-codes", []);
  const [methodId, setMethodId] = useLocalStorage<DeliveryMethodId>(
    "checkout-delivery",
    "standard",
  );
  const items = getCartItems(lines);
  const subtotal = getCartSubtotal(lines);
  const method = deliveryMethods.find((option) => option.id === methodId) ?? deliveryMethods[0];
  const delivery = deliveryPrice(method, subtotal);
  const discount = Math.min(
    subtotal,
    codes.reduce((sum, entry) => sum + entry.amount, 0),
  );

  return {
    items,
    subtotal,
    method,
    setMethodId,
    delivery,
    codes,
    setCodes,
    total: subtotal + delivery - discount,
  };
}
