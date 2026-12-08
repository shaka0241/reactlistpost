import type { Product } from '../types/product.types';
import { ProductCard } from './ProductCard';
import { ErrorAlert } from './ui/ErrorAlert';
import { Loader } from './ui/Loader';

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  onRetry: () => void;
}

export function ProductList({
  products,
  isLoading,
  error,
  onRetry,
}: ProductListProps) {
  if (isLoading) {
    return <Loader message="Cargando catálogo de productos..." />;
  }

  if (error) {
    return (
      <ErrorAlert
        title="No se pudieron cargar los productos"
        message={error}
        onRetry={onRetry}
      />
    );
  }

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

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
