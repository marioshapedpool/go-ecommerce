import { useState, useEffect } from "react";
import { getBrands } from "../../api/products";

export function useBrands() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getBrands();
        setBrands(response || []);
      } catch (err) {
        console.error("Error fetching brands:", err);
        setError("No se pudieron cargar las marcas.");
      } finally {
        setLoading(false);
      }
    };
    fetchBrands();
  }, []);

  return { brands, loading, error };
}
