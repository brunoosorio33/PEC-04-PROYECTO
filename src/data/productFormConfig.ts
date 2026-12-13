
import * as Yup from "yup";
import type { ProductFormValues } from "../types/product.types";

export const API_PRODUCTS_URL = import.meta.env.VITE_PRODUCTS_URL;

export const ROAST_TYPES = [
  "claro",
  "medio",
  "oscuro",
] as const;

export const INITIAL_PRODUCT_VALUES: ProductFormValues = {
  nombre: "",
  descripcion: "",
  precio: 0,
  origen: "",
  tipo_tueste: "medio",
  formato_gramos: 250,
  notas_cata: [],
  stock: 1,
  disponible: true,
};

export const productValidationSchema = Yup.object({
  nombre: Yup.string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(80, "El nombre no puede superar los 80 caracteres")
    .required("El nombre es obligatorio"),

  descripcion: Yup.string()
    .trim()
    .min(10, "La descripción debe tener al menos 10 caracteres")
    .max(300, "La descripción no puede superar los 300 caracteres")
    .required("La descripción es obligatoria"),

  precio: Yup.number()
    .typeError("Introduce un precio válido")
    .min(0, "El precio no puede ser negativo")
    .required("El precio es obligatorio"),

  origen: Yup.string()
    .trim()
    .required("El origen es obligatorio"),

  tipo_tueste: Yup.string()
    .oneOf([...ROAST_TYPES], "Selecciona un tipo de tueste")
    .required("El tipo de tueste es obligatorio"),

  formato_gramos: Yup.number()
    .typeError("Introduce un formato válido")
    .integer("El formato debe ser un número entero")
    .min(1, "El formato debe ser mayor que cero")
    .required("El formato es obligatorio"),

  notas_cata: Yup.array()
    .of(Yup.string().trim().required())
    .default([]),

  stock: Yup.number()
    .typeError("Introduce una cantidad válida")
    .integer("El stock debe ser un número entero")
    .min(0, "El stock no puede ser negativo")
    .required("El stock es obligatorio"),

  disponible: Yup.boolean().required(),
});
