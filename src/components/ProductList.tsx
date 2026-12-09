// Importa el tipo que representa cada elemento de la colección.
import type { Product } from "../types/product.types";
// Importa el componente visual de un producto individual.
import { ProductCard } from "./ProductCard";
// Importa los componentes reutilizables para errores y carga.
import { ErrorAlert } from "./ui/ErrorAlert";
import { Loader } from "./ui/Loader";

// Describe los datos y acciones que necesita el componente de lista.
interface ProductListProps {
  // Productos que se mostrarán una vez terminada la carga.
  products: Product[];
  // Indica si la petición al servidor continúa en curso.
  isLoading: boolean;
  // Mensaje de error de carga o null cuando no hay error.
  error: string | null;
  // Función para volver a intentar cargar los productos.
  onRetry: () => void;
}

// Elige qué interfaz mostrar según el estado actual de la lista.
export function ProductList({
  products,
  isLoading,
  error,
  onRetry,
}: ProductListProps) {
  // Prioriza el indicador de espera mientras los datos aún se solicitan.
  if (isLoading) {
    return <Loader message="Cargando catálogo de productos..." />;
  }

  // Si falló la petición, presenta el error y ofrece la acción de reintento.
  if (error) {
    return (
      <ErrorAlert
        title="No se pudieron cargar los productos"
        message={error}
        onRetry={onRetry}
      />
    );
  }

  // Informa de forma explícita cuando la API devolvió una lista vacía.
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <p className="text-base font-medium text-slate-700">
          Aún no hay productos registrados
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Utiliza el formulario para crear el primer producto en la API.
        </p>
      </div>
    );
  }

  // Cuando hay datos, crea una tarjeta por producto dentro de una cuadrícula.
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* La clave estable ayuda a React a identificar cada elemento entre renderizados. */}
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
