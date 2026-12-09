// Importa la URL base de la API desde la configuración del proyecto.
import { API_URL } from "../data/product.constants";
// Importa tipos usados para describir las respuestas y solicitudes HTTP.
import type { CreateProductDTO, Product } from "../types/product.types";

// Modela respuestas de lista que pueden venir directamente o dentro de una propiedad.
interface ApiWrappedList {
  data?: Product[];
  products?: Product[];
}

// Modela una respuesta individual envuelta por el servidor en data o product.
interface ApiWrappedSingle {
  data?: Product;
  product?: Product;
}

// Intenta obtener del cuerpo HTTP un mensaje útil para mostrar al usuario.
async function parseErrorMessage(response: Response): Promise<string> {
  try {
    // Interpreta el cuerpo de error como JSON.
    const body = await response.json();
    // Prefiere el mensaje o error de la API y usa el código HTTP como alternativa.
    return (
      body.message || body.error || `Error del servidor (${response.status})`
    );
  } catch {
    // Si el cuerpo no es JSON legible, devuelve un mensaje genérico de comunicación.
    return `Error de comunicación con el servidor (${response.status})`;
  }
}

// Solicita todos los productos y acepta una señal opcional para cancelar la petición.
export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  // Ejecuta una petición GET indicando que esperamos una respuesta JSON.
  const response = await fetch(API_URL, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  // Convierte las respuestas HTTP no exitosas en excepciones con mensaje legible.
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  // Lee el JSON y declara las formas de respuesta que sabemos admitir.
  const payload: Product[] | ApiWrappedList = await response.json();

  // Si la API devuelve un arreglo directamente, lo entrega sin modificar.
  if (Array.isArray(payload)) return payload;
  // Si la lista está dentro de data, devuelve ese arreglo.
  if (Array.isArray(payload.data)) return payload.data;
  // También admite APIs que usan la propiedad products como envoltorio.
  if (Array.isArray(payload.products)) return payload.products;

  // Devuelve una lista vacía si la respuesta no coincide con los formatos esperados.
  return [];
}

// Envía un nuevo producto y devuelve el objeto que responde el servidor.
export async function createProduct(
  newProduct: CreateProductDTO,
): Promise<Product> {
  // Envía el producto mediante POST, serializado como JSON en el cuerpo.
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(newProduct),
  });

  // Si la API indica un fallo HTTP, propaga una excepción descriptiva.
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  // Lee el JSON y acepta tanto el producto directo como las respuestas envueltas.
  const payload: Product | ApiWrappedSingle = await response.json();

  // Devuelve el objeto encontrado dentro de data, si está presente.
  if ("data" in payload && payload.data) return payload.data;
  // Si no hay data, intenta obtener el objeto desde product.
  if ("product" in payload && payload.product) return payload.product;

  // Considera que la respuesta completa ya es el producto creado.
  return payload as Product;
}
