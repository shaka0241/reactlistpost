export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  createdAt?: string;
  updatedAt?: string;
}

export type CreateProductDTO = Omit<Product, '_id' | 'createdAt' | 'updatedAt'>;

export interface ProductFormValues {
  name: string;
  description: string;
  price: string;
  stock: string;
  category: string;
}
