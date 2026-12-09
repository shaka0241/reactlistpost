// Importa hooks de React para estado, efectos secundarios y funciones estables.
import { useCallback, useEffect, useState } from "react";
// Importa las operaciones de red que este hook coordina.
import { createProduct, getProducts } from "../services/product.service";
// Importa los tipos de los productos y del objeto enviado al crearlos.
import type { CreateProductDTO, Product } from "../types/product.types";

// Centraliza el estado y las acciones relacionadas con el catálogo.
export function useProducts() {
  // Guarda la lista y comienza vacía hasta recibir datos del servidor.
  const [products, setProducts] = useState<Product[]>([]);
  // Indica si se está leyendo la lista; inicia activo para mostrar carga inicial.
  const [isLoading, setIsLoading] = useState<boolean>(true);
  // Indica si el envío del formulario está en curso.
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  // Guarda un error de lectura o null cuando no hay ningún error.
  const [fetchError, setFetchError] = useState<string | null>(null);
  // Guarda por separado los errores al crear un producto.
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Guarda temporalmente el mensaje de confirmación de creación.
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Carga el catálogo y conserva una referencia estable entre renderizados.
  const loadProducts = useCallback(async (signal?: AbortSignal) => {
    // Activa el indicador y limpia cualquier error previo de lectura.
    setIsLoading(true);
    setFetchError(null);

    try {
      // Pide los productos al servicio y actualiza el estado al recibirlos.
      const data = await getProducts(signal);
      setProducts(data);
    } catch (error) {
      // Ignora cancelaciones intencionadas, por ejemplo al desmontar el componente.
      if (error instanceof DOMException && error.name === "AbortError") return;

      // Usa el mensaje de la excepción o un texto alternativo para errores desconocidos.
      const message =
        error instanceof Error
          ? error.message
          : "No se pudo conectar con el servidor. Verifica tu conexión a internet.";
      // Publica el error para que la interfaz pueda mostrarlo.
      setFetchError(message);
    } finally {
      // Evita actualizar estado al finalizar una petición que ya fue cancelada.
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  // Carga los productos al montar el componente y cancela la petición al desmontarlo.
  useEffect(() => {
    // Crea una señal que permite interrumpir la petición HTTP.
    const controller = new AbortController();
    // Inicia la carga pasando la señal de cancelación al servicio.
    loadProducts(controller.signal);

    // React ejecuta esta limpieza cuando el componente deja de estar montado.
    return () => controller.abort();
  }, [loadProducts]);

  // Programa la retirada del mensaje de éxito después de unos segundos.
  useEffect(() => {
    // No crea temporizador cuando no existe mensaje que ocultar.
    if (!successMessage) return;

    // Limpia la confirmación después de cuatro segundos.
    const timer = window.setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);

    // Cancela el temporizador anterior si cambia el mensaje o se desmonta la vista.
    return () => window.clearTimeout(timer);
  }, [successMessage]);

  // Crea el producto y devuelve true o false para indicar el resultado del envío.
  const addProduct = useCallback(
    async (dto: CreateProductDTO): Promise<boolean> => {
      // Activa el estado de envío y limpia avisos de intentos anteriores.
      setIsSubmitting(true);
      setSubmitError(null);
      setSuccessMessage(null);

      try {
        // Envía los datos a la API y recibe el producto ya creado.
        const created = await createProduct(dto);
        // Inserta el producto nuevo al principio sin mutar el arreglo existente.
        setProducts((prev) => [created, ...prev]);
        // Prepara un mensaje de éxito usando el nombre devuelto por el servidor.
        setSuccessMessage(`Producto "${created.name}" creado correctamente.`);
        // Informa al formulario de que puede limpiar sus campos.
        return true;
      } catch (error) {
        // Obtiene un mensaje de error útil incluso si la excepción no es estándar.
        const message =
          error instanceof Error
            ? error.message
            : "Error de conexión al intentar crear el producto.";
        // Guarda el mensaje para que el formulario lo presente en pantalla.
        setSubmitError(message);
        // Indica al formulario que el envío no terminó correctamente.
        return false;
      } finally {
        // Desactiva el estado de envío tanto si tuvo éxito como si falló.
        setIsSubmitting(false);
      }
    },
    [],
  );

  // Expone una acción sencilla para volver a solicitar el catálogo.
  const retryFetch = useCallback(() => {
    loadProducts();
  }, [loadProducts]);

  // Devuelve los datos, estados y acciones que consumen los componentes de la página.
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
