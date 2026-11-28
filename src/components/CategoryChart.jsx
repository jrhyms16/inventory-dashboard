import { formatCurrency } from "../utils/stats";

const MAX_BARS = 8;

// Horizontal bar chart built with plain HTML and CSS.
// Clicking a bar filters the table to that category.
export default function CategoryChart({ data, selected, onSelect }) {
  const bars = data.slice(0, MAX_BARS);
  const max = bars.length ? bars[0].value : 1;

  return (
    <section className="panel" aria-label="Stock value by category">
      <h2>Stock value by category</h2>
      <p className="panel__hint">Top {bars.length}. Select a bar to filter the table.</p>
      <ul className="bars">
        {bars.map(({ category, value }) => (
          <li key={category}>
            <button
              type="button"
              className={`bar ${selected === category ? "bar--active" : ""}`}
              aria-pressed={selected === category}
              onClick={() => onSelect(selected === category ? "" : category)}
            >
              <span className="bar__label">{category.replace(/-/g, " ")}</span>
              <span className="bar__track">
                <span className="bar__fill" style={{ width: `${(value / max) * 100}%` }} />
              </span>
              <span className="bar__value">{formatCurrency(value)}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
