import { useEffect, useRef } from "react";

const inputClass =
  "mt-1 block w-full rounded-lg bg-input px-4 py-2 focus:outline-2 focus:outline-primary";

const EditProductDialog = ({ product, onSave, onClose }) => {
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
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      aria-labelledby="edit-title"
      className="m-auto w-[24rem] max-w-[calc(100vw-2rem)] rounded-xl bg-card p-6 text-text backdrop:bg-overlay/50"
    >
      <h2 id="edit-title" className="mb-4 text-xl font-bold">
        Edit product
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm">
          Name
          <input
            name="name"
            defaultValue={product.name}
            required
            pattern=".*\S.*"
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          Price ($)
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            defaultValue={product.price}
            required
            className={inputClass}
          />
        </label>
        <label className="block text-sm">
          In stock
          <input
            name="stock"
            type="number"
            min="0"
            step="1"
            defaultValue={product.stock}
            required
            className={inputClass}
          />
        </label>
        <div className="flex justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg bg-border px-4 py-2"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-primary px-4 py-2 text-white"
          >
            Save
          </button>
        </div>
      </form>
    </dialog>
  );
};

export default EditProductDialog;
