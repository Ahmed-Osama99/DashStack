import { Fragment, Suspense, lazy, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductThumb from "../components/ProductThumb";
import ReorderButton from "../components/ReorderButton";
import { useShop } from "../hooks/useShop";
import {
  formatAge,
  formatMoney,
  getSales,
  getUnitsSold,
  plural,
} from "../lib/shop";

// the chart library is heavy, so it loads after the rest of the page
const SalesChart = lazy(() => import("../components/SalesChart"));

const PERIODS = [7, 30, 90];
const QUEUE_LENGTH = 6;

const Briefing = ({ toPack, onHold, low }) => {
  const parts = [
    toPack && { to: "/orders?status=to-pack", text: `${plural(toPack, "order")} to pack` },
    onHold && { to: "/orders?status=on-hold", text: `${onHold} on hold` },
    low && { to: "/products?show=low", text: `${plural(low, "product")} running out` },
  ].filter(Boolean);

  return (
    <div className="tape px-4 py-8 md:mr-8 md:px-8 md:py-10">
      <p className="mb-3 font-medium">
        {new Date().toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
        })}
      </p>
      <h1 className="display max-w-[24ch] text-[clamp(1.875rem,4.2vw,3.25rem)] leading-[1.12] text-balance">
        {parts.length === 0
          ? "Nothing to pack and stock looks healthy."
          : parts.map((part, i) => (
              <Fragment key={part.to}>
                {i > 0 && (i === parts.length - 1 ? " and " : ", ")}
                <Link
                  to={part.to}
                  className="underline decoration-2 underline-offset-[0.18em] outline-offset-4 hover:decoration-4 focus-visible:outline-[#14241f]"
                >
                  {part.text}
                </Link>
              </Fragment>
            ))}
        {parts.length > 0 && "."}
      </h1>
    </div>
  );
};

const SectionHead = ({ title, children }) => (
  <div className="mb-2 flex min-h-9 flex-wrap items-center justify-between gap-x-4 gap-y-2">
    <h2 className="display text-xl">{title}</h2>
    {children}
  </div>
);

const Queue = ({ orders, products }) => {
  const { updateOrder, notify } = useShop();
  // oldest first: those customers have waited longest
  const queue = orders
    .filter((o) => o.status === "to-pack" || o.status === "on-hold")
    .sort((a, b) => a.placedAt - b.placedAt);

  const handleMove = (order, status, text) =>
    notify(`Order ${order.id} ${text}`, updateOrder(order.id, status));

  return (
    <section>
      <SectionHead title="Orders waiting">
        <Link to="/orders" className="text-sm font-semibold text-brand-text underline-offset-4 hover:underline">
          All orders
        </Link>
      </SectionHead>
      {queue.length === 0 && (
        <p className="border-t border-line py-6 text-muted">
          Every order has been sent.
        </p>
      )}
      <ul>
        {queue.slice(0, QUEUE_LENGTH).map((order) => {
          const product = products.find((p) => p.id === order.productId);
          const isOnHold = order.status === "on-hold";
          return (
            <li
              key={order.id}
              className="flex items-center gap-3 border-t border-line py-3"
            >
              <ProductThumb product={product} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">
                  {order.quantity} × {product?.name ?? "Deleted product"}
                </p>
                <p className="text-sm text-muted">
                  {isOnHold && order.holdReason ? (
                    <span className="text-danger">{order.holdReason}</span>
                  ) : (
                    `${order.customer}, ${formatAge(order.placedAt).toLowerCase()}`
                  )}
                </p>
              </div>
              {isOnHold ? (
                <button
                  className="btn"
                  onClick={() => handleMove(order, "to-pack", "is ready to pack")}
                >
                  Release
                  <span className="sr-only"> order {order.id}</span>
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => handleMove(order, "shipped", "marked as shipped")}
                >
                  Mark shipped
                  <span className="sr-only"> order {order.id}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {queue.length > QUEUE_LENGTH && (
        <p className="border-t border-line pt-3 text-sm text-muted">
          {queue.length - QUEUE_LENGTH} more after these
        </p>
      )}
    </section>
  );
};

const RunningOut = ({ products }) => {
  const low = products
    .filter((p) => p.isLow)
    .sort((a, b) => a.daysLeft - b.daysLeft);

  return (
    <section>
      <SectionHead title="Running out" />
      {low.length === 0 && (
        <p className="border-t border-line py-6 text-muted">
          Every product has more than two weeks of stock.
        </p>
      )}
      <ul>
        {low.map((product) => (
          <li
            key={product.id}
            className="flex items-center gap-3 border-t border-line py-3"
          >
            <ProductThumb product={product} />
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{product.name}</p>
              <p className="text-sm text-muted">
                {product.stock === 0
                  ? "Out of stock"
                  : `${product.stock} left, ${
                      product.daysLeft === 0
                        ? "gone today"
                        : `lasts ${plural(product.daysLeft, "day")}`
                    }`}
              </p>
            </div>
            <ReorderButton product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
};

const Sales = ({ orders, products }) => {
  const [days, setDays] = useState(30);
  const { current, previous, points, step } = useMemo(
    () => getSales(orders, days),
    [orders, days],
  );
  const change = previous ? Math.round((current / previous - 1) * 100) : 0;

  const bestSellers = useMemo(() => {
    const units = getUnitsSold(orders, days);
    return products
      .map((p) => ({ ...p, units: units.get(p.id) ?? 0 }))
      .filter((p) => p.units > 0)
      .sort((a, b) => b.units - a.units)
      .slice(0, 6);
  }, [orders, products, days]);

  return (
    <div className="border-t-2 border-ink pt-5">
      <SectionHead title="Sales">
        <div role="group" aria-label="Period" className="flex">
          {PERIODS.map((period) => (
            <button
              key={period}
              aria-pressed={days === period}
              onClick={() => setDays(period)}
              className={`btn -ml-px rounded-none first:rounded-l last:rounded-r focus-visible:z-1 ${
                days === period ? "btn-primary" : ""
              }`}
            >
              {period} days
            </button>
          ))}
        </div>
      </SectionHead>
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div>
          <p className="display text-5xl">{formatMoney(current)}</p>
          <p className="mt-1 mb-5 text-muted">
            {change === 0
              ? `Same as the ${days} days before`
              : `${Math.abs(change)}% ${change > 0 ? "more" : "less"} than the ${days} days before`}
          </p>
          <Suspense fallback={<div className="h-80" />}>
            <SalesChart points={points} days={days} step={step} />
          </Suspense>
        </div>
        <section>
          <h3 className="mb-4 font-semibold">Best sellers, units sold</h3>
          <ol className="space-y-4">
            {bestSellers.map((product) => (
              <li key={product.id}>
                <div className="mb-1.5 flex justify-between gap-3 text-[0.9375rem]">
                  <span className="truncate">{product.name}</span>
                  <span className="font-semibold tabular-nums">
                    {product.units}
                  </span>
                </div>
                <div
                  className="h-3 rounded-r bg-brand"
                  style={{
                    width: `${(product.units / bestSellers[0].units) * 100}%`,
                  }}
                />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
};

const Today = () => {
  const { orders, products } = useShop();
  const count = (status) => orders.filter((o) => o.status === status).length;

  return (
    <>
      <Briefing
        toPack={count("to-pack")}
        onHold={count("on-hold")}
        low={products.filter((p) => p.isLow).length}
      />
      <div className="px-4 pt-8 md:px-8">
        <div className="mb-12 grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-2">
          <Queue orders={orders} products={products} />
          <RunningOut products={products} />
        </div>
        <Sales orders={orders} products={products} />
      </div>
    </>
  );
};

export default Today;
