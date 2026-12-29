export const LOW_STOCK_DAYS = 14;

export const STATUSES = [
  { id: "to-pack", label: "To pack" },
  { id: "on-hold", label: "On hold" },
  { id: "shipped", label: "Shipped" },
  { id: "delivered", label: "Delivered" },
  { id: "cancelled", label: "Cancelled" },
];

export const getStatusLabel = (id) => STATUSES.find((s) => s.id === id).label;

export const imageUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

// dates
export const startOfDay = (date, dayOffset = 0) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + dayOffset);

export const dayKey = (date) =>
  `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

const daysBetween = (from, to) =>
  Math.round((startOfDay(to) - startOfDay(from)) / 86400000);

export const formatAge = (date, now = new Date()) => {
  const days = daysBetween(date, now);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
};

export const formatDate = (date) =>
  date.toLocaleDateString("en-GB", { day: "numeric", month: "short" });

// numbers
export const formatMoney = (amount) =>
  amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  });

export const plural = (count, one, many = `${one}s`) =>
  `${count} ${count === 1 ? one : many}`;

// sales
const isSale = (order) => order.status !== "cancelled";

// full days only, so an unfinished today never looks like a drop in sales
const inWindow = (orders, startOffset, endOffset, now) => {
  const start = startOfDay(now, startOffset);
  const end = startOfDay(now, endOffset);
  return orders.filter(
    (o) => isSale(o) && o.placedAt >= start && o.placedAt < end,
  );
};

const sum = (list, key) => list.reduce((total, item) => total + item[key], 0);

export const getSales = (orders, days, now = new Date()) => {
  const current = sum(inWindow(orders, -days, 0, now), "total");
  const previous = sum(inWindow(orders, -days * 2, -days, now), "total");
  // daily sales of a small shop jump around, so longer periods get 10 points
  const step = days > 7 ? days / 10 : 1;
  const points = [];

  for (let offset = -days; offset < 0; offset += step) {
    points.push({
      start: startOfDay(now, offset),
      end: startOfDay(now, offset + step - 1),
      current: sum(inWindow(orders, offset, offset + step, now), "total"),
      previous: sum(
        inWindow(orders, offset - days, offset - days + step, now),
        "total",
      ),
    });
  }

  return { current, previous, points, step };
};

export const getUnitsSold = (orders, days, now = new Date()) => {
  const units = new Map();
  for (const order of inWindow(orders, -days, 0, now)) {
    units.set(
      order.productId,
      (units.get(order.productId) ?? 0) + order.quantity,
    );
  }
  return units;
};

// how many days the stock lasts at the pace of the last 30 days
export const getDaysLeft = (stock, unitsSold30) =>
  unitsSold30 === 0 ? Infinity : Math.floor(stock / (unitsSold30 / 30));

// enough for the next 30 days, rounded up to a box of 5
export const getReorderAmount = (unitsSold30) =>
  Math.max(5, Math.ceil(unitsSold30 / 5) * 5);
