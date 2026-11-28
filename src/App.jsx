import { useMemo, useState } from "react";
import { useProducts } from "./hooks/useProducts";
import { useDebounce } from "./hooks/useDebounce";
import { computeKpis, valueByCategory, LOW_STOCK_LIMIT } from "./utils/stats";
import KpiCards from "./components/KpiCards";
import CategoryChart from "./components/CategoryChart";
import InventoryTable from "./components/InventoryTable";

const PAGE_SIZE = 10;

export default function App() {
  const { products, loading, error, retry } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [onlyLow, setOnlyLow] = useState(false);
  const [sort, setSort] = useState({ key: "stock", dir: "asc" });
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 300);

  // Figures and chart always describe the whole inventory.
  const kpis = useMemo(() => computeKpis(products), [products]);
  const chartData = useMemo(() => valueByCategory(products), [products]);

  // The table follows the filters and the sort order.
  const rows = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const filtered = products.filter(
      (p) =>
        (!query || p.title.toLowerCase().includes(query)) &&
        (!category || p.category === category) &&
        (!onlyLow || p.stock <= LOW_STOCK_LIMIT)
    );

    const direction = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const x = a[sort.key];
      const y = b[sort.key];
      return (typeof x === "string" ? x.localeCompare(y) : x - y) * direction;
    });
  }, [products, debouncedSearch, category, onlyLow, sort]);

  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = rows.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handleSort = (key) => {
    setSort((prev) =>
      prev.key === key ? { key, dir: prev.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }
    );
    setPage(1);
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setOnlyLow(false);
    setPage(1);
  };

  return (
    <div className="shell">
      <header className="top">
        <h1>Inventory Dashboard</h1>
        <p>Track stock levels and spot products that need reordering.</p>
      </header>

      {loading && <p className="status">Loading inventory...</p>}

      {error && (
        <div className="status status--error">
          <p>Could not load inventory: {error}</p>
          <button type="button" onClick={retry}>Try again</button>
        </div>
      )}

      {!loading && !error && (
        <>
          <KpiCards kpis={kpis} />

          <div className="columns">
            <CategoryChart
              data={chartData}
              selected={category}
              onSelect={(c) => {
                setCategory(c);
                setPage(1);
              }}
            />

            <section className="panel" aria-label="Inventory table">
              <h2>Inventory</h2>

              <div className="toolbar">
                <input
                  type="search"
                  placeholder="Search products"
                  aria-label="Search products"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                />
                <label className="check">
                  <input
                    type="checkbox"
                    checked={onlyLow}
                    onChange={(e) => {
                      setOnlyLow(e.target.checked);
                      setPage(1);
                    }}
                  />
                  Low stock only
                </label>
                {(search || category || onlyLow) && (
                  <button type="button" className="link-btn" onClick={clearFilters}>
                    Clear filters
                  </button>
                )}
              </div>

              {category && (
                <p className="panel__hint">Category: <span className="cap">{category.replace(/-/g, " ")}</span></p>
              )}

              {rows.length === 0 ? (
                <p className="status">No products match these filters.</p>
              ) : (
                <>
                  <InventoryTable rows={visible} sort={sort} onSort={handleSort} />
                  <nav className="pagination" aria-label="Pagination">
                    <button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>
                      Previous
                    </button>
                    <span>Page {currentPage} of {totalPages}</span>
                    <button type="button" disabled={currentPage === totalPages} onClick={() => setPage(currentPage + 1)}>
                      Next
                    </button>
                  </nav>
                </>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
