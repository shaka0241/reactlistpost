import { useFormik } from 'formik';
import {
  INITIAL_PRODUCT_VALUES,
  PRODUCT_CATEGORIES,
} from '../data/product.constants';
import { productValidationSchema } from '../data/product.schema';
import type { CreateProductDTO, ProductFormValues } from '../types/product.types';
import { ErrorAlert } from './ui/ErrorAlert';

interface ProductFormProps {
  onSubmitProduct: (product: CreateProductDTO) => Promise<boolean>;
  isSubmitting: boolean;
  submitError: string | null;
  successMessage: string | null;
}

export function ProductForm({
  onSubmitProduct,
  isSubmitting,
  submitError,
  successMessage,
}: ProductFormProps) {
  const formik = useFormik<ProductFormValues>({
    initialValues: INITIAL_PRODUCT_VALUES,
    validationSchema: productValidationSchema,
    onSubmit: async (values, helpers) => {
      const payload: CreateProductDTO = {
        name: values.name.trim(),
        description: values.description.trim(),
        price: Number(values.price),
        stock: Number(values.stock),
        category: values.category,
      };

      const wasCreated = await onSubmitProduct(payload);

      if (wasCreated) {
        helpers.resetForm();
      }
    },
  });

  const getFieldClass = (field: keyof ProductFormValues) => {
    const hasError = Boolean(formik.touched[field] && formik.errors[field]);
    return `mt-1 block w-full rounded-lg border px-3 py-2 text-sm text-slate-900 shadow-xs outline-none transition ${
      hasError
        ? 'border-red-400 bg-red-50/40 focus:border-red-500 focus:ring-2 focus:ring-red-200'
        : 'border-slate-300 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200'
    }`;
  };

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
      <h2 className="text-lg font-semibold text-slate-900">Nuevo producto</h2>
      <p className="mt-1 text-sm text-slate-500">
        Completa todos los campos para registrar un artículo en la base de datos.
      </p>

      <div className="mt-4 space-y-3">
        {submitError && (
          <ErrorAlert title="Error al guardar" message={submitError} />
        )}

        {successMessage && (
          <div
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
          >
            {successMessage}
          </div>
        )}
      </div>

      <form onSubmit={formik.handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700">
            Nombre
          </label>
          <input
            id="name"
            type="text"
            placeholder="Ej. Teclado Mecánico RGB"
            disabled={isSubmitting}
            className={getFieldClass('name')}
            {...formik.getFieldProps('name')}
          />
          {formik.touched.name && formik.errors.name && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-slate-700">
            Categoría
          </label>
          <select
            id="category"
            disabled={isSubmitting}
            className={getFieldClass('category')}
            {...formik.getFieldProps('category')}
          >
            <option value="">Selecciona una categoría...</option>
            {PRODUCT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {formik.touched.category && formik.errors.category && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.category}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-slate-700">
              Precio (€)
            </label>
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="49.99"
              disabled={isSubmitting}
              className={getFieldClass('price')}
              {...formik.getFieldProps('price')}
            />
            {formik.touched.price && formik.errors.price && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {formik.errors.price}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="stock" className="block text-sm font-medium text-slate-700">
              Stock
            </label>
            <input
              id="stock"
              type="number"
              step="1"
              min="0"
              placeholder="15"
              disabled={isSubmitting}
              className={getFieldClass('stock')}
              {...formik.getFieldProps('stock')}
            />
            {formik.touched.stock && formik.errors.stock && (
              <p className="mt-1 text-xs font-medium text-red-600">
                {formik.errors.stock}
              </p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            Descripción
          </label>
          <textarea
            id="description"
            rows={3}
            placeholder="Describe las características principales del producto..."
            disabled={isSubmitting}
            className={getFieldClass('description')}
            {...formik.getFieldProps('description')}
          />
          {formik.touched.description && formik.errors.description && (
            <p className="mt-1 text-xs font-medium text-red-600">
              {formik.errors.description}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting && (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
          )}
          {isSubmitting ? 'Guardando producto...' : 'Crear producto'}
        </button>
      </form>
    </section>
  );
}
