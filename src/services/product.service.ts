import { API_URL } from '../data/product.constants';
import type { CreateProductDTO, Product } from '../types/product.types';

interface ApiWrappedList {
  data?: Product[];
  products?: Product[];
}

interface ApiWrappedSingle {
  data?: Product;
  product?: Product;
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const body = await response.json();
    return body.message || body.error || `Error del servidor (${response.status})`;
  } catch {
    return `Error de comunicación con el servidor (${response.status})`;
  }
}

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_URL, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const payload: Product[] | ApiWrappedList = await response.json();

  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.products)) return payload.products;

  return [];
}

export async function createProduct(newProduct: CreateProductDTO): Promise<Product> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(newProduct),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const payload: Product | ApiWrappedSingle = await response.json();

  if ('data' in payload && payload.data) return payload.data;
  if ('product' in payload && payload.product) return payload.product;

  return payload as Product;
}
