// Describe la forma de un producto recibido o almacenado por la API.
export interface Product {
  // Identificador único que asigna el servidor.
  _id: string;
  // Nombre legible del artículo.
  name: string;
  // Descripción detallada del artículo.
  description: string;
  // Precio expresado como número.
  price: number;
  // Unidades disponibles actualmente.
  stock: number;
  // Categoría a la que pertenece el producto.
  category: string;
  // Fecha opcional de creación que puede enviar la API.
  createdAt?: string;
  // Fecha opcional de última actualización que puede enviar la API.
  updatedAt?: string;
}

// Define los campos que se envían al crear; excluye id y fechas generadas por el servidor.
export type CreateProductDTO = Omit<Product, "_id" | "createdAt" | "updatedAt">;

// Representa los valores del formulario antes de convertirlos al formato de la API.
export interface ProductFormValues {
  // Los controles HTML entregan texto, incluso para los campos numéricos.
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
}
