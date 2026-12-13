
import { useEffect, useRef } from "react";
import { useFormik } from "formik";
import {INITIAL_PRODUCT_VALUES,ROAST_TYPES,productValidationSchema,} from "../data/productFormConfig";
import type { Product, ProductFormValues } from "../types/product.types";

interface ProductFormProps {
  selectedProduct: Product | null;
  isMutating: boolean;
  onSubmitProduct: (values: ProductFormValues) => Promise<boolean>;
  onCancelEdit: () => void;
}

export const ProductForm = ({
  selectedProduct,
  isMutating,
  onSubmitProduct,
  onCancelEdit,
}: ProductFormProps) => {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const isEditing = Boolean(selectedProduct);

  const formik = useFormik<ProductFormValues>({
    initialValues: selectedProduct
      ? {
          nombre: selectedProduct.nombre,
          descripcion: selectedProduct.descripcion,
          precio: selectedProduct.precio,
          origen: selectedProduct.origen,
          tipo_tueste: selectedProduct.tipo_tueste,
          formato_gramos: selectedProduct.formato_gramos,
          notas_cata: selectedProduct.notas_cata ?? [],
          stock: selectedProduct.stock,
          disponible: selectedProduct.disponible,
        }
      : INITIAL_PRODUCT_VALUES,
    enableReinitialize: true,
    validationSchema: productValidationSchema,
    onSubmit: async (values, helpers) => {
      const normalizedValues: ProductFormValues = {
        ...values,
        precio: Number(values.precio),
        formato_gramos: Number(values.formato_gramos),
        stock: Number(values.stock),
        disponible: Number(values.stock) > 0,
        notas_cata: values.notas_cata
          .map((nota) => nota.trim())
          .filter(Boolean),
      };

      const success = await onSubmitProduct(normalizedValues);

      if (success) {
        helpers.resetForm({ values: INITIAL_PRODUCT_VALUES });
      }
    },
  });

  useEffect(() => {
    if (selectedProduct) {
      nameInputRef.current?.focus();
    }
  }, [selectedProduct]);

  const inputClass = (field: keyof ProductFormValues) => {
    const hasError =
      formik.touched[field] && Boolean(formik.errors[field]);

    return `w-full rounded-lg border px-3 py-2.5 text-sm outline-none transition ${
      hasError
        ? "border-red-400 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-100"
        : "border-[#d8c9b8] bg-white focus:border-[#76513b] focus:ring-2 focus:ring-[#eadfd3]"
    }`;
  };

  return (
    <form onSubmit={formik.handleSubmit} noValidate  className="space-y-5 rounded-2xl border border-[#e5d9cc] bg-[#fffdf9] p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#98765d]">Archive Coffee</p>
          <h2 className="text-xl font-bold text-[#3d2b20]">{isEditing ? "Editar café" : "Añadir nuevo café"}</h2>
          <p className="mt-1 text-xs text-[#8b7767]">{isEditing? `Editando ID: ${selectedProduct?._id}`: "Completa los datos para añadirlo al inventario."}</p>
        </div>
        {isEditing && (
          <button
            type="button"
            onClick={onCancelEdit} className="cursor-pointer text-xs font-semibold text-[#8b6045] underline hover:text-[#493326]">
            Cancelar
          </button>
        )}
      </div>
      <div>
        <label htmlFor="nombre" className="mb-1.5 block text-xs font-semibold text-[#594333]"> Nombre del café </label>
          <input
          ref={nameInputRef}
          id="nombre"
          name="nombre"
          type="text"
          placeholder="Ej. Colombia Huila"
          value={formik.values.nombre}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("nombre")}
        />
        {formik.touched.nombre && formik.errors.nombre && (
          <p className="mt-1 text-xs text-red-600">
            {formik.errors.nombre}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="origen" className="mb-1.5 block text-xs font-semibold text-[#594333]">Origen</label>
        <input
          id="origen"
          name="origen"
          type="text"
          placeholder="Ej. Huila, Colombia"
          value={formik.values.origen}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("origen")}
        />

        {formik.touched.origen && formik.errors.origen && (
          <p className="mt-1 text-xs text-red-600">
            {formik.errors.origen}
          </p>
        )}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="tipo_tueste" className="mb-1.5 block text-xs font-semibold text-[#594333]"> Tipo de tueste </label>
            <select
            id="tipo_tueste"
            name="tipo_tueste"
            value={formik.values.tipo_tueste}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("tipo_tueste")}>
            {ROAST_TYPES.map((tipo) => (
              <option key={tipo} value={tipo}>
                {tipo.charAt(0).toUpperCase() + tipo.slice(1)}
              </option>
            ))}
          </select>

          {formik.touched.tipo_tueste && formik.errors.tipo_tueste && (
            <p className="mt-1 text-xs text-red-600">
              {formik.errors.tipo_tueste}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="formato_gramos" className="mb-1.5 block text-xs font-semibold text-[#594333]"> Formato (g) </label>
          <input
            id="formato_gramos"
            name="formato_gramos"
            type="number"
            min="1"
            value={formik.values.formato_gramos}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("formato_gramos")}
          />

          {formik.touched.formato_gramos &&
            formik.errors.formato_gramos && (
              <p className="mt-1 text-xs text-red-600">
                {formik.errors.formato_gramos}
              </p>
            )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="precio" className="mb-1.5 block text-xs font-semibold text-[#594333]">Precio (€)</label>
          <input
            id="precio"
            name="precio"
            type="number"
            min="0"
            step="0.01"
            value={formik.values.precio}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("precio")}
          />

          {formik.touched.precio && formik.errors.precio && (
            <p className="mt-1 text-xs text-red-600">
              {formik.errors.precio}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="stock" className="mb-1.5 block text-xs font-semibold text-[#594333]">Stock</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            value={formik.values.stock}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={inputClass("stock")}
          />

          {formik.touched.stock && formik.errors.stock && (
            <p className="mt-1 text-xs text-red-600">
              {formik.errors.stock}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="descripcion" className="mb-1.5 block text-xs font-semibold text-[#594333]">Descripción</label>
        <textarea
          id="descripcion"
          name="descripcion"
          rows={3}
          placeholder="Describe las características de este café..."
          value={formik.values.descripcion}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          className={inputClass("descripcion")}
        />

        {formik.touched.descripcion && formik.errors.descripcion && (
          <p className="mt-1 text-xs text-red-600">
            {formik.errors.descripcion}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="notas_cata" className="mb-1.5 block text-xs font-semibold text-[#594333]"> Notas de cata</label>

        <input
          id="notas_cata"
          name="notas_cata"
          type="text"
          placeholder="Ej. Chocolate, frutos rojos, caramelo"
          value={formik.values.notas_cata.join(", ")}
          onChange={(event) => {
            void formik.setFieldValue(
              "notas_cata",
              event.target.value.split(","),
            );
          }}
          onBlur={formik.handleBlur}
          className={inputClass("notas_cata")}
        />

        <p className="mt-1 text-xs text-[#927d6b]">Separa las notas de cata con comas.</p>
      </div>

      <label className="flex items-center gap-2 text-sm text-[#594333]">
        <input
          type="checkbox"
          name="disponible"
          checked={Number(formik.values.stock) > 0}
          disabled
          className="h-4 w-4 accent-[#76513b]"/>Producto disponible para la venta</label>
      <button
        type="submit"
        disabled={formik.isSubmitting || isMutating}
        className="w-full cursor-pointer rounded-xl bg-[#5b3d2b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#402a1e] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {formik.isSubmitting || isMutating
          ? isEditing
            ? "Actualizando..."
            : "Guardando..."
          : isEditing
            ? "Guardar cambios"
            : "Añadir café al inventario"}
      </button>
    </form>
  );
};
