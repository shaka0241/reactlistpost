// Importa Yup, biblioteca que construye reglas de validación para los datos.
import * as Yup from "yup";

// Define las reglas que deben cumplir los campos antes de enviar el formulario.
export const productValidationSchema = Yup.object({
  // El nombre se recorta y debe tener entre 3 y 80 caracteres.
  name: Yup.string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(80, "El nombre no puede superar los 80 caracteres")
    .required("El nombre del producto es obligatorio"),

  // La descripción se recorta y debe contener entre 10 y 300 caracteres.
  description: Yup.string()
    .trim()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(300, "La descripción no puede superar los 300 caracteres")
    .required("La descripción es obligatoria"),

  // El precio debe poder convertirse en número y ser mayor que cero.
  price: Yup.number()
    .typeError("El precio debe ser un número válido")
    .positive("El precio debe ser mayor a 0")
    .required("El precio es obligatorio"),

  // El stock debe ser numérico, entero y no negativo.
  stock: Yup.number()
    .typeError("El stock debe ser un número válido")
    .integer("El stock debe ser un número entero")
    .min(0, "El stock no puede ser negativo")
    .required("El stock es obligatorio"),

  // La categoría es texto y no puede quedar vacía tras quitar espacios.
  category: Yup.string().trim().required("Selecciona una categoría"),
});
