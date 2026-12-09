// Importa el formulario que permite registrar un producto nuevo.
import { ProductForm } from "../components/ProductForm";
// Importa la lista que muestra los productos existentes.
import { ProductList } from "../components/ProductList";
// Importa el hook que coordina datos, peticiones y estados de la pantalla.
import { useProducts } from "../hooks/useProducts";

// Define la página completa del catálogo de productos.
export function ProductsPage() {
  // Obtiene del hook tanto los datos como las acciones para operar con ellos.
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

  // El JSX siguiente organiza el encabezado, el formulario y el catálogo.
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Contenedor de página con altura mínima de pantalla y colores base. */}
      {/* Encabezado con el título y las acciones generales del catálogo. */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 sm:px-6">
          <div>
            {/* Nombre visible de la aplicación. */}
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Gestión de Productos
            </h1>
            {/* Indica las tecnologías principales usadas en el ejemplo. */}
            <p className="text-sm text-slate-500">
              React + TypeScript + Formik + Clean Architecture
            </p>
          </div>

          {/* Agrupa el contador de productos y el control para recargar. */}
          <div className="flex items-center gap-3">
            {/* Muestra la cantidad y ajusta el sustantivo al singular o plural. */}
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {products.length}{" "}
              {products.length === 1 ? "producto" : "productos"}
            </span>
            {/* Solicita de nuevo los datos y se desactiva mientras ya se cargan. */}
            <button
              type="button"
              onClick={retryFetch}
              disabled={isLoading}
              className="cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-50"
            >
              {/* Texto que identifica la acción del botón. */}
              Actualizar
            </button>
          </div>
        </div>
      </header>

      {/* Distribuye el formulario y el catálogo en columnas adaptables. */}
      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12">
        {/* Columna del formulario; en pantallas grandes permanece visible al desplazarse. */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-6">
            {/* Pasa al formulario la acción de crear y sus estados de respuesta. */}
            <ProductForm
              onSubmitProduct={addProduct}
              isSubmitting={isSubmitting}
              submitError={submitError}
              successMessage={successMessage}
            />
          </div>
        </aside>

        {/* Columna que presenta la lista, los errores o el indicador de carga. */}
        <section className="lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            {/* Título de la zona donde se muestran los productos. */}
            <h2 className="text-lg font-semibold text-slate-900">
              Catálogo actual
            </h2>
          </div>

          {/* Entrega a la lista los datos y el mecanismo para reintentar la carga. */}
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
