export type CategoryId =
  "tents" | "backpacks" | "clothing" | "footwear" | "cooking" | "sleeping" | "climbing" | "water";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  subcategories: string[];
};

export type ProductTag = "new" | "sale" | "bestseller" | "eco";

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: CategoryId;
  subcategory: string;
  /** Price in cents. */
  price: number;
  /** Price before a sale, in cents. */
  previousPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  deliveryDays: number;
  weightGrams: number;
  colors: string[];
  tags: ProductTag[];
  summary: string;
};
