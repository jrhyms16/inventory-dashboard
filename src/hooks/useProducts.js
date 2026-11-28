import { useEffect, useState } from "react";

const API_URL =
  "https://dummyjson.com/products?limit=0&select=title,category,price,stock,rating,brand";

// Fetches inventory data once from the REST API and exposes
// loading / error state plus a retry function.
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetch(API_URL, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [attempt]);

  return { products, loading, error, retry: () => setAttempt((a) => a + 1) };
}
