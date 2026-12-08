import type { Product } from '../types/product.types';

interface ProductCardProps {
  product: Product;
}

const currencyFormatter = new Intl.NumberFormat('es-ES', {
  style: 'currency',
  currency: 'EUR',
});

export function ProductCard({ product }: ProductCardProps) {
  const hasStock = product.stock > 0;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
            {product.category || 'Sin categoría'}
          </span>

          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
              hasStock
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-rose-50 text-rose-700'
            }`}
          >
            {hasStock ? `Stock: ${product.stock}` : 'Agotado'}
          </span>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-slate-900">
          {product.name}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>
      </div>

      <div className="mt-4 border-t border-slate-100 pt-3">
        <p className="text-xl font-bold text-slate-900">
          {currencyFormatter.format(Number(product.price) || 0)}
        </p>
      </div>
    </article>
  );
}
