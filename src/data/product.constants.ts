import type { ProductFormValues } from "../types/product.types";

export const API_URL: string =
  import.meta.env.VITE_API_URL || "https://apirest01.vercel.app/api/products";

export const PRODUCT_CATEGORIES = [
  "hardware",
  "perifericos",
  "software",
  "accesorios",
] as const;

export const INITIAL_PRODUCT_VALUES: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
};
