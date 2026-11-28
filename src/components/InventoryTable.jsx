import { LOW_STOCK_LIMIT } from "../utils/stats";

const COLUMNS = [
  { key: "title", label: "Product" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price" },
  { key: "stock", label: "Stock" },
  { key: "rating", label: "Rating" },
];

export default function InventoryTable({ rows, sort, onSort }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {COLUMNS.map((col) => {
              const active = sort.key === col.key;
              return (
                <th
                  key={col.key}
                  aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                >
                  <button type="button" className="th-btn" onClick={() => onSort(col.key)}>
                    {col.label}
                    {active && <span aria-hidden="true">{sort.dir === "asc" ? " \u25B2" : " \u25BC"}</span>}
                  </button>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td className="cap">{p.category.replace(/-/g, " ")}</td>
              <td>${p.price.toFixed(2)}</td>
              <td>
                {p.stock}
                {p.stock <= LOW_STOCK_LIMIT && <span className="badge">Low</span>}
              </td>
              <td>{p.rating.toFixed(1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
