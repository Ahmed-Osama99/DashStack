// Sample orders for the last 180 days, always relative to today, so the demo
// never looks out of date. The same day always produces the same orders.
const DAYS = 180;
const DAY_MS = 24 * 60 * 60 * 1000;

const FIRST_NAMES = ["Amina", "Ben", "Carla", "Daniel", "Elif", "Farah", "George", "Hana", "Ivan", "Julia", "Karim", "Lena", "Marco", "Nadia", "Oliver", "Priya", "Rosa", "Samuel", "Tara", "Yusuf"];
const LAST_NAMES = ["Adams", "Becker", "Costa", "Dawson", "Evans", "Fischer", "Garcia", "Haddad", "Ivanov", "Jensen", "Khan", "Lopez", "Moretti", "Novak", "Owens", "Patel"];
const HOLD_REASONS = ["Address is missing a street number", "Payment not confirmed", "Customer asked to wait"];

// small seeded random number generator (mulberry32)
const createRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pick = (list, random) => list[Math.floor(random() * list.length)];

const pickProduct = (products, random) => {
  const total = products.reduce((sum, p) => sum + p.popularity, 0);
  let left = random() * total;
  return products.find((p) => (left -= p.popularity) < 0) ?? products[0];
};

const getStatus = (ageInDays, roll) => {
  if (roll < 0.04) return "cancelled";
  if (ageInDays < 4 && roll < 0.14) return "on-hold";
  if (ageInDays < 1.2) return "to-pack";
  if (ageInDays < 3 && roll < 0.22) return "to-pack";
  return ageInDays < 5 ? "shipped" : "delivered";
};

export const generateOrders = (products, now = new Date()) => {
  const orders = [];

  for (let age = 0; age < DAYS; age++) {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - age);
    const dayNumber = Math.round(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_MS,
    );
    const random = createRandom(dayNumber);
    const isWeekend = [5, 6].includes(date.getDay());
    const season = 4.6 + Math.sin(dayNumber / 23) * 0.6;
    const count = Math.round(season * (0.65 + random() * 0.7) * (isWeekend ? 1.35 : 1));

    // minutes after 07:00, sorted so order numbers follow the clock
    const minutes = Array.from({ length: count }, () =>
      Math.floor(random() * 15 * 60),
    ).sort((a, b) => a - b);

    for (let i = 0; i < count; i++) {
      const placedAt = new Date(date);
      placedAt.setHours(7, minutes[i]);
      const product = pickProduct(products, random);
      const quantityRoll = random();
      const customer = `${pick(FIRST_NAMES, random)} ${pick(LAST_NAMES, random)}`;
      const statusRoll = random();
      const holdReason = pick(HOLD_REASONS, random);
      if (placedAt > now) continue;

      const quantity = quantityRoll < 0.05 ? 3 : quantityRoll < 0.22 ? 2 : 1;
      const status = getStatus((now - placedAt) / DAY_MS, statusRoll);
      orders.push({
        id: dayNumber * 10 + i,
        customer,
        productId: product.id,
        quantity,
        total: product.price * quantity,
        placedAt,
        status,
        holdReason: status === "on-hold" ? holdReason : null,
      });
    }
  }

  return orders.sort((a, b) => b.placedAt - a.placedAt);
};
