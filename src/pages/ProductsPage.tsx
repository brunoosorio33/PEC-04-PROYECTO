
import { ProductForm } from "../components/ProductForm";
import { ProductList } from "../components/ProductList";
import { StatusAlert } from "../components/StatusAlert";
import { useProductsManager } from "../hooks/useProductsManager";

export const ProductsPage = () => {
  const {
    products,
    selectedProduct,
    isLoading,
    isMutating,
    error,
    feedback,
    formContainerRef,
    handleSaveProduct,
    handleEditProduct,
    handleRetry,
    handleCancelEdit,
    handleDeleteProduct,
    clearError,
    dismissFeedback,
  } = useProductsManager();

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0,
  );

  const availableProducts = products.filter(
    (product) => product.disponible,
  ).length;

  return (
    <div className="min-h-screen bg-[#FDF8F6] text-[#1F1F1F]">
      <header className="bg-[#3E2723] text-white">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-5 py-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-[0.12em] sm:text-3xl">
                ARCHIVE COFFEE
              </h1>
              <p className="mt-1 text-[9px] tracking-[0.28em] text-[#D7CBC7]">
                SPECIALTY COFFEE · ADMINISTRATION
              </p>
            </div>

            <div className="flex items-center gap-2 border border-[#5D4037] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#D7CBC7]" />
              <span className="text-[10px] tracking-[0.16em] text-white">
                TIENDA ACTIVA
              </span>
            </div>
          </div>

          <nav className="flex gap-8 overflow-x-auto border-t border-[#5D4037] pt-4 text-[10px] font-medium tracking-[0.18em]">
            <span className="border-b-2 border-white pb-4 text-white">
              INVENTARIO
            </span>
            <span className="pb-4 text-[#D7CBC7]">
              CATÁLOGO DE CAFÉS
            </span>
            <span className="pb-4 text-[#D7CBC7]">
              ORÍGENES
            </span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8 lg:py-10">
        <div className="mb-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B7C75]">
            Panel de administración
          </p>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-[#1F1F1F] sm:text-4xl">
                Inventario
              </h2>
              <p className="mt-2 text-sm text-[#8B7C75]">
                Gestiona y consulta tu colección de cafés.
              </p>
            </div>

            <span className="border border-[#D7CBC7] bg-white px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5D4037]">
              {products.length} productos
            </span>
          </div>
        </div>

        <div className="mb-6 space-y-3">
          {error && (
            <StatusAlert
              type="error"
              message={error}
              onRetry={handleRetry}
              onClose={clearError}
            />
          )}

          {feedback && (
            <StatusAlert
              type={feedback.type}
              message={feedback.text}
              onClose={dismissFeedback}
            />
          )}
        </div>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <article className="border border-[#D7CBC7] bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B7C75]">
              Cafés registrados
            </p>
            <p className="mt-3 text-3xl font-semibold text-[#3E2723]">
              {products.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs text-[#8B7C75]">
              Productos en la colección
            </p>
          </article>

          <article className="border border-[#D7CBC7] bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B7C75]">
              Unidades en stock
            </p>
            <p className="mt-3 text-3xl font-semibold text-[#3E2723]">
              {totalStock}
            </p>
            <p className="mt-1 text-xs text-[#8B7C75]">
              Unidades registradas
            </p>
          </article>

          <article className="border border-[#D7CBC7] bg-white p-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8B7C75]">
              Cafés disponibles
            </p>
            <p className="mt-3 text-3xl font-semibold text-[#3E2723]">
              {availableProducts.toString().padStart(2, "0")}
            </p>
            <p className="mt-1 text-xs text-[#8B7C75]">
              Productos disponibles para la venta
            </p>
          </article>
        </section>

        <div className="grid grid-cols-1 items-start gap-8 xl:grid-cols-12">
          <section
            ref={formContainerRef}
            className="xl:col-span-4 xl:sticky xl:top-6"
          >
            <div className="mb-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B7C75]">
                {selectedProduct ? "Modificar producto" : "Nuevo producto"}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-[#1F1F1F]">
                {selectedProduct ? "Editar café" : "Añadir un café"}
              </h3>
              <p className="mt-1 text-xs leading-5 text-[#8B7C75]">
                {selectedProduct
                  ? "Actualiza los datos del café seleccionado."
                  : "Completa la información para incorporar un café a la colección."}
              </p>
            </div>

            <div className="border border-[#D7CBC7] bg-white p-5 sm:p-6">
              <ProductForm
                selectedProduct={selectedProduct}
                isMutating={isMutating}
                onSubmitProduct={handleSaveProduct}
                onCancelEdit={handleCancelEdit}
              />
            </div>
          </section>

          <section className="min-w-0 xl:col-span-8">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-[#D7CBC7] pb-5">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B7C75]">
                  Archive Collection
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-[#1F1F1F]">
                  Tu colección
                </h3>
                <p className="mt-1 text-sm text-[#8B7C75]">
                  Administra los cafés registrados en tu inventario.
                </p>
              </div>

              <span className="bg-[#3E2723] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                {products.length} cafés
              </span>
            </div>

            <ProductList
              products={products}
              selectedProductId={selectedProduct?._id ?? null}
              isLoading={isLoading}
              isMutating={isMutating}
              onEdit={handleEditProduct}
              onDelete={handleDeleteProduct}
            />
          </section>
        </div>
      </main>

      <footer className="mt-12 border-t border-[#D7CBC7] bg-[#F3F3F3] px-5 py-6">
        <p className="text-center text-[9px] font-semibold tracking-[0.25em] text-[#5D4037]">
          ARCHIVE COFFEE
        </p>
        <p className="mt-2 text-center text-[9px] tracking-wider text-[#8B7C75]">
          SPECIALTY COFFEE INVENTORY
        </p>
      </footer>
    </div>
  );
};
