import { ProductForm } from '../components/ProductForm';
import { ProductList } from '../components/ProductList';
import { useProducts } from '../hooks/useProducts';

export function ProductsPage() {
  const {
    products,
    isLoading,
    isSubmitting,
    fetchError,
    submitError,
    successMessage,
    addProduct,
    retryFetch,
  } = useProducts();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Gestión de Productos
            </h1>
            <p className="text-sm text-slate-500">
              React + TypeScript + Formik + Clean Architecture
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {products.length} {products.length === 1 ? 'producto' : 'productos'}
            </span>
            <button
              type="button"
              onClick={retryFetch}
              disabled={isLoading}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              Actualizar
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12">
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-6">
            <ProductForm
              onSubmitProduct={addProduct}
              isSubmitting={isSubmitting}
              submitError={submitError}
              successMessage={successMessage}
            />
          </div>
        </aside>

        <section className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Catálogo actual
            </h2>
          </div>

          <ProductList
            products={products}
            isLoading={isLoading}
            error={fetchError}
            onRetry={retryFetch}
          />
        </section>
      </main>
    </div>
  );
}
