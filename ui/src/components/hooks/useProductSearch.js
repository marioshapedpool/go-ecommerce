import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { searchProducts } from "../../api/products";
import { useDebounce } from "./useDebounce";

export function useProductSearch() {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const query = searchParams.toString();
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!debouncedQuery) {
        setResults([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const resp = await searchProducts(debouncedQuery);
        setResults(resp.data || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Lo sentimos, no pudimos completar tu búsqueda.");
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedQuery]);

  return { results, loading, error, query };
}
