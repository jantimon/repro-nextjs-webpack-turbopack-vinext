import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { type CartLine, initialCart } from "./cart";

type CartState = {
  lines: CartLine[];
  itemCount: number;
  isMiniCartOpen: boolean;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  setQuantity: (productSlug: string, quantity: number) => void;
  addToCart: (productSlug: string, color: string) => void;
};

const CartContext = createContext<CartState | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(initialCart);
  const [isMiniCartOpen, setMiniCartOpen] = useState(false);

  const value = useMemo<CartState>(
    () => ({
      lines,
      itemCount: lines.reduce((sum, line) => sum + line.quantity, 0),
      isMiniCartOpen,
      openMiniCart: () => setMiniCartOpen(true),
      closeMiniCart: () => setMiniCartOpen(false),
      setQuantity: (productSlug, quantity) =>
        setLines((current) =>
          current
            .map((line) => (line.productSlug === productSlug ? { ...line, quantity } : line))
            .filter((line) => line.quantity > 0),
        ),
      addToCart: (productSlug, color) => {
        setLines((current) => {
          const existing = current.find((line) => line.productSlug === productSlug);
          if (existing) {
            return current.map((line) =>
              line === existing ? { ...line, quantity: line.quantity + 1 } : line,
            );
          }
          return [...current, { productSlug, quantity: 1, color }];
        });
        setMiniCartOpen(true);
      },
    }),
    [lines, isMiniCartOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartState {
  const cart = useContext(CartContext);
  if (!cart) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return cart;
}
