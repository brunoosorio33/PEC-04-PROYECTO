
import { LoadingSpinner } from "./LoadingSpinner";
import { ProductCard } from "./ProductCard";
import type { Product } from "../types/product.types";

interface ProductListProps {
  products: Product[];
  selectedProductId: string | null;
  isLoading: boolean;
  isMutating: boolean;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export const ProductList = ({
  products,
  selectedProductId,
  isLoading,
  isMutating,
  onEdit,
  onDelete,
}: ProductListProps) => {
  if (isLoading) {
    return <LoadingSpinner message="Consultando inventario de cafés..." />;
  }

  if (products.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d8c9b8] bg-[#fffdf9] p-12 text-center">
        <p className="text-base font-semibold text-[#3d2b20]">No hay cafés registrados</p>
        <p className="mt-1 text-sm text-[#8b7767]">Utiliza el formulario para añadir el primer café al inventario.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {products.map((product) => (
        <ProductCard
          key={product._id}
          product={product}
          isSelected={product._id === selectedProductId}
          isMutating={isMutating}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};
