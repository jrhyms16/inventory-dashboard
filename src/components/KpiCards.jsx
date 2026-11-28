import { formatCurrency, LOW_STOCK_LIMIT } from "../utils/stats";

export default function KpiCards({ kpis }) {
  const items = [
    { label: "Products", value: kpis.totalProducts },
    { label: "Stock value", value: formatCurrency(kpis.totalValue) },
    {
      label: "Low stock",
      value: kpis.lowStock,
      note: `${LOW_STOCK_LIMIT} units or fewer`,
      warn: kpis.lowStock > 0,
    },
    { label: "Average rating", value: `${kpis.avgRating.toFixed(2)} / 5` },
  ];

  return (
    <section className="kpis" aria-label="Key figures">
      {items.map((item) => (
        <div key={item.label} className={`kpi ${item.warn ? "kpi--warn" : ""}`}>
          <p className="kpi__label">{item.label}</p>
          <p className="kpi__value">{item.value}</p>
          {item.note && <p className="kpi__note">{item.note}</p>}
        </div>
      ))}
    </section>
  );
}
