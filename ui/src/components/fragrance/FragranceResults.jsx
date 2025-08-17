import { useProductSearch } from "../hooks/useProductSearch";
import { ProductGridSkeleton } from "../Skeletons/ProductGridSkeleton";
import { EmptyState } from "./EmptyState";
import { AlertTriangle } from "lucide-react";
import ProductGridSearch from "./ProductGridSearch";

export default function FragranceResults() {
  const { results, loading, error, query } = useProductSearch();

  const renderContent = () => {
    if (loading) {
      return <ProductGridSkeleton />;
    }

    if (error) {
      return (
        <div className="p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-3">
          <AlertTriangle /> {error}
        </div>
      );
    }

    if (!query) {
      return (
        <div className="p-4 text-gray-500">
          Usa la barra de búsqueda para encontrar fragancias.
        </div>
      );
    }

    if (results.length > 0) {
      return <ProductGridSearch products={results} />;
    }

    return <EmptyState query={new URLSearchParams(query).get("q") || ""} />;
  };

  return (
    <div className="p-4">
      {!loading && !error && results.length > 0 && (
        <h2 className="text-lg font-semibold mb-4">
          Resultados de la búsqueda ({results.length})
        </h2>
      )}

      {renderContent()}
    </div>
  );
}
