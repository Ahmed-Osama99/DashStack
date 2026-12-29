import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { faStar as faStarOutline } from "@fortawesome/free-regular-svg-icons";
import EditProductDialog from "../components/EditProductDialog";
import PageHead from "../components/PageHead";
import ProductThumb from "../components/ProductThumb";
import ReorderButton from "../components/ReorderButton";
import Tabs from "../components/Tabs";
import { useShop } from "../hooks/useShop";
import { LOW_STOCK_DAYS, formatMoney, plural } from "../lib/shop";

const EMPTY_TEXT = {
  all: "No products match this search.",
  low: "Nothing is running out. Every product has more than two weeks of stock.",
  starred: "Star a product to keep it here.",
};

// a bar of the next 30 days, filled for as long as the stock lasts
const StockBar = ({ product }) => (
  <div>
    <p
      className={`whitespace-nowrap ${product.isLow ? "font-semibold text-danger" : ""}`}
    >
      {product.stock === 0
        ? "Out of stock"
        : product.daysLeft > 90
          ? "Over 90 days"
          : plural(product.daysLeft, "day")}
    </p>
    <div className="mt-1.5 h-1.5 w-full max-w-36 rounded-full bg-sunken">
      <div
        className={`h-full rounded-full ${product.daysLeft <= LOW_STOCK_DAYS ? "bg-danger" : "bg-brand"}`}
        style={{ width: `${Math.min(100, (product.daysLeft / 30) * 100)}%` }}
      />
    </div>
  </div>
);

const Products = () => {
  const { products, updateProduct, deleteProduct, toggleStar, notify } =
    useShop();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const show = params.get("show") ?? "all";
  const editing = products.find((p) => p.id === editingId);

  const matching = products.filter((p) =>
    `${p.name} ${p.category}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const lists = {
    all: matching,
    low: matching.filter((p) => p.isLow),
    starred: matching.filter((p) => p.isStarred),
  };
  const visible = [...(lists[show] ?? lists.all)].sort(
    (a, b) => a.daysLeft - b.daysLeft,
  );

  const handleSave = (changes) => {
    notify(`Saved ${changes.name}`, updateProduct(editing.id, changes));
    setEditingId(null);
  };

  const handleDelete = () => {
    notify(`Deleted ${editing.name}`, deleteProduct(editing.id));
    setEditingId(null);
  };

  return (
    <>
      <PageHead title="Products">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Product or category"
          aria-label="Search products"
          className="field w-full sm:w-72"
        />
      </PageHead>
      <Tabs
        label="Show"
        value={show}
        onChange={(id) =>
          setParams(id === "all" ? {} : { show: id }, { replace: true })
        }
        options={[
          { id: "all", label: "All", count: lists.all.length },
          { id: "low", label: "Running out", count: lists.low.length },
          { id: "starred", label: "Starred", count: lists.starred.length },
        ]}
      />
      {visible.length === 0 ? (
        <p className="px-4 py-14 text-center text-muted">
          {query ? EMPTY_TEXT.all : (EMPTY_TEXT[show] ?? EMPTY_TEXT.all)}
        </p>
      ) : (
        <table className="w-full text-left">
          <thead className="hidden text-sm text-muted md:table-header-group">
            <tr className="border-b border-line">
              <th className="py-3 pl-8 font-medium">Product</th>
              <th className="px-4 py-3 text-right font-medium">Price</th>
              <th className="px-4 py-3 text-right font-medium">
                Sold in 30 days
              </th>
              <th className="px-4 py-3 text-right font-medium">In stock</th>
              <th className="px-4 py-3 font-medium">Stock lasts</th>
              <th className="py-3 pr-8 pl-4">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((product) => (
              <tr key={product.id} className="border-b border-line">
                <td className="py-3 pl-4 md:pl-8">
                  <div className="flex items-center gap-3">
                    <ProductThumb product={product} className="h-12 w-12" />
                    <div>
                      <p className="font-semibold">
                        {product.name}
                        <button
                          onClick={() => toggleStar(product.id)}
                          aria-pressed={product.isStarred}
                          aria-label={`Star ${product.name}`}
                          className={`ml-1 rounded p-1 text-sm ${product.isStarred ? "text-ink" : "text-muted hover:text-ink"}`}
                        >
                          <FontAwesomeIcon
                            icon={product.isStarred ? faStar : faStarOutline}
                          />
                        </button>
                      </p>
                      <p className="text-sm text-muted">
                        <span className="hidden md:inline">
                          {product.category}
                        </span>
                        <span className="md:hidden">
                          {product.stock} in stock,{" "}
                          {product.daysLeft > 90
                            ? "lasts over 90 days"
                            : `lasts ${plural(product.daysLeft, "day")}`}
                        </span>
                      </p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-right tabular-nums md:table-cell">
                  {formatMoney(product.price)}
                </td>
                <td className="hidden px-4 py-3 text-right tabular-nums md:table-cell">
                  {product.sold30}
                </td>
                <td className="hidden px-4 py-3 text-right tabular-nums md:table-cell">
                  {product.stock}
                  {product.incoming && (
                    <p className="text-sm text-muted">
                      {product.incoming} on the way
                    </p>
                  )}
                </td>
                <td className="hidden px-4 py-3 md:table-cell">
                  <StockBar product={product} />
                </td>
                <td className="py-3 pr-4 pl-2 md:pr-8">
                  <div className="flex flex-col items-end justify-end gap-2 md:flex-row">
                    {product.isLow && <ReorderButton product={product} />}
                    <button
                      className="btn"
                      onClick={() => setEditingId(product.id)}
                    >
                      Edit<span className="sr-only"> {product.name}</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editing && (
        <EditProductDialog
          product={editing}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setEditingId(null)}
        />
      )}
    </>
  );
};

export default Products;
