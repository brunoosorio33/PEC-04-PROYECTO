
export interface Product {
  _id: string;
  id: string;
  nombre: string;
  descripcion: string;
  precio: number;
  origen: string;
  tipo_tueste: "claro" | "medio" | "oscuro";
  formato_gramos: number;
  notas_cata: string[];
  stock: number;
  disponible: boolean;
  fecha_creacion: {
    date: Date;
  };
  usuario_creador_id: string;
}

export type ProductFormValues = Omit<
  Product,
  "_id" | "id" | "fecha_creacion" | "usuario_creador_id"
>;

export interface FeedbackMessage {
  type: "success" | "error";
  text: string;
}

export interface ProductStore {
  products: Product[];
  selectedProduct: Product | null;
  isLoading: boolean;
  isMutating: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  addProduct: (payload: ProductFormValues) => Promise<boolean>;
  updateProduct: (
    id: string,
    payload: ProductFormValues,
  ) => Promise<boolean>;
  deleteProduct: (id: string) => Promise<boolean>;
  setSelectedProduct: (product: Product | null) => void;
  clearError: () => void;
}
