import * as Yup from 'yup';

export const productValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(3, 'El nombre debe tener al menos 3 caracteres')
    .max(80, 'El nombre no puede superar los 80 caracteres')
    .required('El nombre del producto es obligatorio'),

  description: Yup.string()
    .trim()
    .min(10, 'La descripción debe tener al menos 10 caracteres')
    .max(300, 'La descripción no puede superar los 300 caracteres')
    .required('La descripción es obligatoria'),

  price: Yup.number()
    .typeError('El precio debe ser un número válido')
    .positive('El precio debe ser mayor a 0')
    .required('El precio es obligatorio'),

  stock: Yup.number()
    .typeError('El stock debe ser un número válido')
    .integer('El stock debe ser un número entero')
    .min(0, 'El stock no puede ser negativo')
    .required('El stock es obligatorio'),

  category: Yup.string()
    .trim()
    .required('Selecciona una categoría'),
});
