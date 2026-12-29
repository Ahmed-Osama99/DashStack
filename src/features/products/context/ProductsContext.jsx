import { createContext, useState } from "react";
import data from "../../../data/products.json";
import EditProductDialog from "../components/EditProductDialog";

const ProductsContext = createContext();

const initialProducts = data.categories.flatMap((cat) =>
  cat.products.map((product) => ({ ...product, category: cat.name })),
);

// Edits stay in memory only, so a page refresh restores the demo data
export const ProductsProvider = ({ children }) => {
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState(null);

  const updateProduct = (id, changes) =>
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...changes } : p)),
    );

  const deleteProduct = (id) =>
    setProducts((prev) => prev.filter((p) => p.id !== id));

  return (
    <ProductsContext.Provider
      value={{ products, setEditingProduct, deleteProduct }}
    >
      {children}
      {editingProduct && (
        <EditProductDialog
          product={editingProduct}
          onSave={(changes) => updateProduct(editingProduct.id, changes)}
          onClose={() => setEditingProduct(null)}
        />
      )}
    </ProductsContext.Provider>
  );
};

export { ProductsContext };
