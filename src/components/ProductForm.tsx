// Importa el hook de Formik que administra valores, validación y envío del formulario.
import { useFormik } from "formik";
// Importa los valores iniciales y las opciones del selector de categorías.
import {
  INITIAL_PRODUCT_VALUES,
  PRODUCT_CATEGORIES,
} from "../data/product.constants";
// Importa el esquema que valida los campos antes del envío.
import { productValidationSchema } from "../data/product.schema";
// Importa los tipos del DTO de creación y los valores que maneja el formulario.
import type {
  CreateProductDTO,
  ProductFormValues,
} from "../types/product.types";
// Reutiliza el aviso visual para presentar errores de envío.
import { ErrorAlert } from "./ui/ErrorAlert";

// Declara las propiedades que la página debe proporcionar a este formulario.
interface ProductFormProps {
  // Recibe la función de creación y espera que informe si tuvo éxito.
  onSubmitProduct: (product: CreateProductDTO) => Promise<boolean>;
  // Permite desactivar controles mientras se procesa la petición.
  isSubmitting: boolean;
  // Contiene el error de creación o null cuando no hay error.
  submitError: string | null;
  // Contiene el aviso de éxito o null cuando no hay confirmación.
  successMessage: string | null;
}

// Renderiza un formulario controlado por Formik.
export function ProductForm({
  onSubmitProduct,
  isSubmitting,
  submitError,
  successMessage,
}: ProductFormProps) {
  // Configura Formik con los valores iniciales, las reglas y la función de envío.
  const formik = useFormik<ProductFormValues>({
    initialValues: INITIAL_PRODUCT_VALUES,
    validationSchema: productValidationSchema,
    onSubmit: async (values, helpers) => {
      // Convierte los campos numéricos de texto y limpia espacios de los textos.
      const payload: CreateProductDTO = {
        name: values.name.trim(),
        description: values.description.trim(),
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category,
      };

      // Envía el objeto normalizado a la función recibida desde la página.
      const wasCreated = await onSubmitProduct(payload);

      // Solo vacía el formulario cuando la operación confirma que fue exitosa.
      if (wasCreated) {
        helpers.resetForm();
      }
    },
  });

  // Devuelve clases CSS y marca el campo visualmente si ya se mostró un error.
  const getFieldClass = (field: keyof ProductFormValues) => {
    // Un error solo se considera visible si el usuario ya interactuó con el campo.
    const hasError = Boolean(formik.touched[field] && formik.errors[field]);
    // Combina estilos comunes con los estilos del estado válido o con error.
    return `mt-1 block w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-xs outline-none transition ${
      hasError
        ? "border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-200"
        : "border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
    }`;
  };

  // Dibuja avisos y campos; Formik conecta cada control con su estado y validación.
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      {/* Sección que agrupa el título, las notificaciones y el formulario. */}
      <h2 className="text-lg font-semibold text-slate-900">Nuevo producto</h2>
      <p className="mt-1 text-sm text-slate-500">
        Completa todos los campos para registrar un artículo en la base de
        datos.
      </p>

      {/* Contenedor de los mensajes condicionales de error y confirmación. */}
      <div className="mt-4 space-y-3">
        {/* Solo muestra el error cuando la petición de creación ha fallado. */}
        {submitError && (
          <ErrorAlert title="Error al guardar" message={submitError} />
        )}

        {/* Solo presenta el mensaje de éxito mientras exista en el estado. */}
        {successMessage && (
          <div
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
          >
            {successMessage}
          </div>
        )}
      </div>

      {/* Desactiva la validación HTML nativa para usar las reglas y mensajes de Yup. */}
      <form
        onSubmit={formik.handleSubmit}
        noValidate
        className="mt-5 space-y-4"
      >
        {/* Campo de texto para el nombre del artículo. */}
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-700"
          >
            Nombre
          </label>
          {/* Campo conectado a Formik, bloqueado mientras se envía el formulario. */}
          <input
            id="name"
            type="text"
            placeholder="Ej. Teclado Mecánico RGB"
            disabled={isSubmitting}
            className={getFieldClass("name")}
            {...formik.getFieldProps("name")}
          />
          {/* El error aparece después de que Formik marque el campo como visitado. */}
          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.name}
            </p>
          )}
        </div>

        {/* Campo desplegable para seleccionar una categoría conocida. */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-slate-700"
          >
            Categoría
          </label>
          {/* Formik administra el valor seleccionado y las categorías generan opciones. */}
          <select
            id="category"
            disabled={isSubmitting}
            className={getFieldClass("category")}
            {...formik.getFieldProps("category")}
          >
            <option value="">Selecciona una categoría...</option>
            {PRODUCT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {/* Explica por qué la selección no es válida, si existe un error visible. */}
          {formik.touched.category && formik.errors.category && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.category}
            </p>
          )}
        </div>

        {/* Agrupa precio y stock en dos columnas cuando hay espacio suficiente. */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Entrada numérica para el precio, con incrementos de céntimos. */}
          <div>
            <label
              htmlFor="price"
              className="block text-sm font-medium text-slate-700"
            >
              Precio (€)
            </label>
            {/* Permite decimales y establece cero como límite inferior del control. */}
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="49.99"
              disabled={isSubmitting}
              className={getFieldClass("price")}
              {...formik.getFieldProps("price")}
            />
            {/* Muestra el mensaje de validación del precio cuando corresponde. */}
            {formik.touched.price && formik.errors.price && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {formik.errors.price}
              </p>
            )}
          </div>

          {/* Entrada numérica para unidades disponibles, solo en números enteros. */}
          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-slate-700"
            >
              Stock
            </label>
            {/* step=1 orienta el control a enteros; min=0 evita valores negativos en la UI. */}
            <input
              id="stock"
              type="number"
              step="1"
              min="0"
              placeholder="15"
              disabled={isSubmitting}
              className={getFieldClass("stock")}
              {...formik.getFieldProps("stock")}
            />
            {/* Muestra el mensaje de validación del stock cuando corresponde. */}
            {formik.touched.stock && formik.errors.stock && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {formik.errors.stock}
              </p>
            )}
          </div>
        </div>

        {/* Campo multilínea para describir las características del producto. */}
        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-slate-700"
          >
            Descripción
          </label>
          {/* El número de filas define la altura inicial del área de texto. */}
          <textarea
            id="description"
            rows={3}
            placeholder="Describe las características principales del producto..."
            disabled={isSubmitting}
            className={getFieldClass("description")}
            {...formik.getFieldProps("description")}
          />
          {/* Informa de los límites de descripción definidos por el esquema Yup. */}
          {formik.touched.description && formik.errors.description && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.description}
            </p>
          )}
        </div>

        {/* Envía el formulario y evita nuevos envíos mientras haya uno en curso. */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {/* Indicador giratorio visible solo durante el envío. */}
          {isSubmitting && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {/* Cambia el texto para que el usuario conozca el estado actual. */}
          {isSubmitting ? "Guardando producto..." : "Crear producto"}
        </button>
      </form>
    </section>
  );
}
