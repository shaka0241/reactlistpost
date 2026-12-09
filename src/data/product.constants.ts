// Importa solo el tipo para comprobar la forma de los valores iniciales.
import type { ProductFormValues } from "../types/product.types";

// Toma la URL del entorno si está configurada; en caso contrario usa la API pública.
export const API_URL: string =
  import.meta.env.VITE_API_URL || "https://apirest01.vercel.app/api/products";

// Lista inmutable de categorías que se ofrecerán en el selector del formulario.
export const PRODUCT_CATEGORIES = [
  "hardware",
  "perifericos",
  "software",
  "accesorios",
] as const;

// Valores que Formik usa para iniciar y limpiar el formulario.
export const INITIAL_PRODUCT_VALUES: ProductFormValues = {
  name: "",
  description: "",
  price: "",
  stock: "",
  category: "",
};
