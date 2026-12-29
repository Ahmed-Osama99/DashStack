import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import DateFilter from "../components/DateFilter";
import PageHead from "../components/PageHead";
import Pagination from "../components/Pagination";
import ProductThumb from "../components/ProductThumb";
import StatusSelect from "../components/StatusSelect";
import Tabs from "../components/Tabs";
import { usePagination } from "../hooks/usePagination";
import { useShop } from "../hooks/useShop";
import {
  STATUSES,
  dayKey,
  formatAge,
  formatDate,
  formatMoney,
  getStatusLabel,
} from "../lib/shop";

const Orders = () => {
  const { orders, products, updateOrder, notify } = useShop();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState("");
  const [days, setDays] = useState([]);
  const status = params.get("status") ?? "all";

  const getProduct = (id) => products.find((p) => p.id === id);

  // the counts on the tabs follow the search and the days
  const text = query.trim().toLowerCase();
  const matching = orders.filter(
    (o) =>
      (days.length === 0 || days.includes(dayKey(o.placedAt))) &&
      `${o.id} ${o.customer} ${getProduct(o.productId)?.name ?? ""}`
        .toLowerCase()
        .includes(text),
  );
  const visible =
    status === "all" ? matching : matching.filter((o) => o.status === status);

  const { pageData, setCurrentPage, ...pagination } = usePagination(visible, 12);

  const changeStatus = (id) => {
    setParams(id === "all" ? {} : { status: id }, { replace: true });
    setCurrentPage(0);
  };

  const handleStatus = (order, next) =>
    notify(
      `Order ${order.id} is now ${getStatusLabel(next).toLowerCase()}`,
      updateOrder(order.id, next),
    );

  const clearFilters = () => {
    setQuery("");
    setDays([]);
    changeStatus("all");
  };

  return (
    <>
      <PageHead title="Orders">
        <div className="relative flex w-full flex-wrap gap-2 sm:w-auto">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(0);
            }}
            placeholder="Customer, product or number"
            aria-label="Search orders"
            className="field min-w-0 flex-1 sm:w-72"
          />
          <DateFilter
            selected={days}
            onChange={(next) => {
              setDays(next);
              setCurrentPage(0);
            }}
          />
        </div>
      </PageHead>
      <Tabs
        label="Order status"
        value={status}
        onChange={changeStatus}
        options={[
          { id: "all", label: "All", count: matching.length },
          ...STATUSES.map((s) => ({
            ...s,
            count: matching.filter((o) => o.status === s.id).length,
          })),
        ]}
      />
      {visible.length === 0 ? (
        <div className="px-4 py-14 text-center md:px-8">
          <p className="mb-4 text-muted">No orders match this search.</p>
          <button className="btn" onClick={clearFilters}>
            Show all orders
          </button>
        </div>
      ) : (
        <table className="w-full text-left">
          <thead className="hidden text-sm text-muted md:table-header-group">
            <tr className="border-b border-line">
              <th className="py-3 pl-8 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Placed</th>
              <th className="px-4 py-3 text-right font-medium">Total</th>
              <th className="py-3 pr-8 pl-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {pageData.map((order) => {
              const product = getProduct(order.productId);
              const productName = `${order.quantity} × ${product?.name ?? "Deleted product"}`;
              return (
                <tr key={order.id} className="border-b border-line">
                  <td className="py-3 pl-4 md:pl-8">
                    <p className="font-semibold">{order.customer}</p>
                    <p className="text-sm text-muted md:hidden">
                      {productName}, {formatMoney(order.total)}
                    </p>
                    <p className="text-sm text-muted tabular-nums">
                      {order.id}
                      <span className="md:hidden">
                        , {formatAge(order.placedAt).toLowerCase()}
                      </span>
                    </p>
                  </td>
                  <td className="hidden px-4 py-3 md:table-cell">
                    <div className="flex items-center gap-3">
                      <ProductThumb product={product} className="h-10 w-10" />
                      {productName}
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 whitespace-nowrap md:table-cell">
                    {formatAge(order.placedAt)}
                    <p className="text-sm text-muted">
                      {formatDate(order.placedAt)}
                    </p>
                  </td>
                  <td className="hidden px-4 py-3 text-right tabular-nums md:table-cell">
                    {formatMoney(order.total)}
                  </td>
                  <td className="py-3 pr-4 pl-4 text-right md:pr-8 md:text-left">
                    <StatusSelect
                      order={order}
                      onChange={(next) => handleStatus(order, next)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
      <Pagination {...pagination} />
    </>
  );
};

export default Orders;
