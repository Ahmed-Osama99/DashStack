import { useShop } from "../hooks/useShop";

const ReorderButton = ({ product }) => {
  const { updateProduct, notify } = useShop();

  const handleReorder = () => {
    const undo = updateProduct(product.id, { incoming: product.reorderAmount });
    notify(`Reordered ${product.reorderAmount} × ${product.name}`, undo);
  };

  return (
    <button className="btn" onClick={handleReorder}>
      Reorder {product.reorderAmount}
      <span className="sr-only"> of {product.name}</span>
    </button>
  );
};

export default ReorderButton;
