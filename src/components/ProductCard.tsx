// Importa el tipo de datos que debe recibir cada tarjeta.
import type { Product } from "../types/product.types";

// Define las propiedades que necesita una tarjeta individual.
interface ProductCardProps {
  product: Product;
}

// Configura el formato local español para representar precios en euros.
const currencyFormatter = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
});

// Muestra la información de un producto en una tarjeta reutilizable.
export function ProductCard({ product }: ProductCardProps) {
  // Calcula si quedan unidades para elegir el texto y color del indicador.
  const hasStock = product.stock > 0;

  // Genera el contenido de la tarjeta a partir de las propiedades del producto.
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-indigo-200 hover:shadow-md">
      {/* Artículo semántico que agrupa los datos del producto. */}
      {/* Agrupa categoría, disponibilidad, nombre y descripción. */}
      <div>
        <div className="flex items-start justify-between gap-2">
          {/* Muestra la categoría y usa un texto alternativo si está vacía. */}
          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700">
            {product.category || "Sin categoría"}
          </span>

          {/* El estilo y el texto cambian según la cantidad de unidades disponibles. */}
          <span
            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
              hasStock
                ? "bg-emerald-50 text-emerald-700"
                : "bg-rose-50 text-rose-700"
            }`}
          >
            {/* Informa del número de unidades o indica que el producto está agotado. */}
            {hasStock ? `Stock: ${product.stock}` : "Agotado"}
          </span>
        </div>

        {/* Presenta el nombre del producto como encabezado de tercer nivel. */}
        <h3 className="mt-3 text-lg font-semibold text-slate-900">
          {product.name}
        </h3>

        {/* Presenta la descripción con un espaciado cómodo para lectura. */}
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
          {product.description}
        </p>
      </div>

      {/* Separa visualmente el precio del resto de la información. */}
      <div className="mt-4 border-t border-slate-100 pt-3">
        {/* Convierte el precio a número y lo muestra en el formato de euros. */}
        <p className="text-xl font-bold text-slate-900">
          {currencyFormatter.format(Number(product.price) || 0)}
        </p>
      </div>
    </article>
  );
}
