import { useCallback, useEffect, useState } from 'react';
import { createProduct, getProducts } from '../services/product.service';
import type { CreateProductDTO, Product } from '../types/product.types';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadProducts = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true);
    setFetchError(null);

    try {
      const data = await getProducts(signal);
      setProducts(data);
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;

      const message =
        error instanceof Error
          ? error.message
          : 'No se pudo conectar con el servidor. Verifica tu conexión a internet.';
      setFetchError(message);
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);

    return () => controller.abort();
  }, [loadProducts]);

  useEffect(() => {
    if (!successMessage) return;

    const timer = window.setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);

    return () => window.clearTimeout(timer);
  }, [successMessage]);

  const addProduct = useCallback(async (dto: CreateProductDTO): Promise<boolean> => {
    setIsSubmitting(true);
    setSubmitError(null);
    setSuccessMessage(null);

    try {
      const created = await createProduct(dto);
      setProducts((prev) => [created, ...prev]);
      setSuccessMessage(`Producto "${created.name}" creado correctamente.`);
      return true;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Error de conexión al intentar crear el producto.';
      setSubmitError(message);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, []);

  const retryFetch = useCallback(() => {
    loadProducts();
  }, [loadProducts]);

  return {
    products,
    isLoading,
    isSubmitting,
    fetchError,
    submitError,
    successMessage,
    addProduct,
    retryFetch,
  };
}
