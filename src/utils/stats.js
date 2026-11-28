// Products with this many units or fewer are treated as low stock.
export const LOW_STOCK_LIMIT = 10;

export function computeKpis(products) {
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
  const lowStock = products.filter((p) => p.stock <= LOW_STOCK_LIMIT).length;
  const avgRating = products.length
    ? products.reduce((sum, p) => sum + p.rating, 0) / products.length
    : 0;

  return { totalProducts: products.length, totalValue, lowStock, avgRating };
}

// Stock value (price x units) per category, largest first.
export function valueByCategory(products) {
  const totals = {};
  for (const p of products) {
    totals[p.category] = (totals[p.category] || 0) + p.price * p.stock;
  }
  return Object.entries(totals)
    .map(([category, value]) => ({ category, value }))
    .sort((a, b) => b.value - a.value);
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export const formatCurrency = (n) => currency.format(n);
