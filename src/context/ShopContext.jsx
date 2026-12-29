import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import initialProducts from "../data/products.json";
import { generateOrders } from "../data/generateOrders";
import {
  LOW_STOCK_DAYS,
  getDaysLeft,
  getReorderAmount,
  getUnitsSold,
} from "../lib/shop";

const ShopContext = createContext();

const readStarred = () => {
  try {
    return JSON.parse(localStorage.getItem("starredProducts")) ?? [];
  } catch {
    return [];
  }
};

// Changes stay in memory only, so a page refresh restores the demo data
export const ShopProvider = ({ children }) => {
  const [orders, setOrders] = useState(() => generateOrders(initialProducts));
  const [rawProducts, setRawProducts] = useState(initialProducts);
  const [starred, setStarred] = useState(readStarred);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    localStorage.setItem("starredProducts", JSON.stringify(starred));
  }, [starred]);

  // products with everything the screens need, worked out from the orders
  const products = useMemo(() => {
    const unitsSold = getUnitsSold(orders, 30);
    return rawProducts.map((product) => {
      const sold30 = unitsSold.get(product.id) ?? 0;
      const daysLeft = getDaysLeft(product.stock, sold30);
      return {
        ...product,
        sold30,
        daysLeft,
        reorderAmount: getReorderAmount(sold30),
        isLow: daysLeft <= LOW_STOCK_DAYS && !product.incoming,
        isStarred: starred.includes(product.id),
      };
    });
  }, [rawProducts, orders, starred]);

  const updateOrder = (id, status) => {
    const before = orders;
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
    return () => setOrders(before);
  };

  const updateProduct = (id, changes) => {
    const before = rawProducts;
    setRawProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...changes } : p)),
    );
    return () => setRawProducts(before);
  };

  const deleteProduct = (id) => {
    const before = rawProducts;
    setRawProducts((prev) => prev.filter((p) => p.id !== id));
    return () => setRawProducts(before);
  };

  const toggleStar = (id) =>
    setStarred((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );

  // every change can be undone from the message at the bottom of the screen
  const notify = (text, undo) => setNotice({ id: Date.now(), text, undo });
  const closeNotice = useCallback(() => setNotice(null), []);

  return (
    <ShopContext.Provider
      value={{
        orders,
        products,
        notice,
        updateOrder,
        updateProduct,
        deleteProduct,
        toggleStar,
        notify,
        closeNotice,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export { ShopContext };
