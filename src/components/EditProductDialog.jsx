import { useEffect, useRef } from "react";
import ProductThumb from "./ProductThumb";

const EditProductDialog = ({ product, onSave, onDelete, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    onSave({
      name: form.get("name").trim(),
      price: Number(form.get("price")),
      stock: Number(form.get("stock")),
    });
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="edit-title"
      className="m-auto w-[26rem] max-w-[calc(100vw-2rem)] rounded-md bg-surface p-6 text-ink backdrop:bg-black/50"
    >
      <div className="mb-5 flex items-center gap-4">
        <ProductThumb product={product} className="h-14 w-14" />
        <h2 id="edit-title" className="display text-2xl">
          Edit product
        </h2>
      </div>
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <label className="col-span-2 text-sm font-medium">
          Name
          <input
            name="name"
            defaultValue={product.name}
            required
            pattern=".*\S.*"
            className="field mt-1 block w-full text-base font-normal"
          />
        </label>
        <label className="text-sm font-medium">
          Price in dollars
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            defaultValue={product.price}
            required
            className="field mt-1 block w-full text-base font-normal"
          />
        </label>
        <label className="text-sm font-medium">
          In stock
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            defaultValue={product.stock}
            required
            className="field mt-1 block w-full text-base font-normal"
          />
        </label>
        <div className="col-span-2 mt-2 flex items-center gap-2">
          <button
            type="button"
            onClick={onDelete}
            className="btn mr-auto text-danger"
          >
            Delete
          </button>
          <button type="button" onClick={onClose} className="btn">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default EditProductDialog;
