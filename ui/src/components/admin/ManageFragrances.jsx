import { useEffect, useState, useCallback } from "react";
import FragranceTable from "./FragranceTable";
import CreateFragranceForm from "./CreateFragranceForm";
import { useDebounce } from "../hooks/useDebounce";
import { searchProducts } from "../../api/products";

const PAGE_SIZE = 20;

export default function AdminFragrancesPanel() {
  const [fragrances, setFragrances] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebounce(search, 500);

  const fetchFragrances = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();

      if (debouncedSearch.trim()) {
        params.append("search", debouncedSearch.trim());
      }
      params.append("page", page);
      params.append("limit", PAGE_SIZE);

      const queryString = params.toString();
      const res = await searchProducts(queryString);

      console.log(res);

      setFragrances(res.data);
      setTotalPages(res.total_pages);
    } catch (err) {
      console.error("Error fetching fragrances:", err);
      setError("Error al cargar los productos. Por favor, intenta de nuevo.");
      setFragrances([]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, page]);

  // Reset to page 1 when search changes
  useEffect(() => {
    if (page !== 1) {
      setPage(1);
    }
  }, [debouncedSearch]);

  // Fetch data whenever search or page changes
  useEffect(() => {
    fetchFragrances();
  }, [fetchFragrances]);

  const handleSearchChange = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handlePageChange = useCallback(
    (newPage) => {
      if (newPage >= 1 && newPage <= totalPages && !isLoading) {
        setPage(newPage);
      }
    },
    [totalPages, isLoading]
  );

  const handleFragranceCreated = useCallback(() => {
    fetchFragrances();
  }, [fetchFragrances]);

  const handleFragranceUpdate = useCallback(() => {
    fetchFragrances();
  }, [fetchFragrances]);

  const renderPaginationButton = (pageNum, isActive = false) => (
    <button
      key={pageNum}
      className={`px-3 py-1 rounded transition-colors ${
        isActive
          ? "bg-black text-white"
          : "bg-gray-200 hover:bg-gray-300 disabled:hover:bg-gray-200"
      }`}
      onClick={() => handlePageChange(pageNum)}
      disabled={isLoading}
      aria-current={isActive ? "page" : undefined}
    >
      {pageNum}
    </button>
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const buttons = [];

    // Previous button
    buttons.push(
      <button
        key="prev"
        className={`px-3 py-1 rounded ${
          page === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
        onClick={() => handlePageChange(page - 1)}
        disabled={page === 1 || isLoading}
        aria-label="Página anterior"
      >
        ‹
      </button>
    );

    // Page numbers logic
    if (totalPages <= 7) {
      // Show all pages if 7 or fewer
      for (let i = 1; i <= totalPages; i++) {
        buttons.push(renderPaginationButton(i, page === i));
      }
    } else {
      // Complex pagination logic for many pages
      const startPage = Math.max(1, page - 2);
      const endPage = Math.min(totalPages, page + 2);

      // Always show first page
      if (startPage > 1) {
        buttons.push(renderPaginationButton(1, page === 1));
        if (startPage > 2) {
          buttons.push(
            <span
              key="ellipsis1"
              className="px-2 text-gray-400"
              aria-hidden="true"
            >
              ...
            </span>
          );
        }
      }

      // Show current page range
      for (let i = startPage; i <= endPage; i++) {
        buttons.push(renderPaginationButton(i, page === i));
      }

      // Always show last page
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          buttons.push(
            <span
              key="ellipsis2"
              className="px-2 text-gray-400"
              aria-hidden="true"
            >
              ...
            </span>
          );
        }
        buttons.push(renderPaginationButton(totalPages, page === totalPages));
      }
    }

    // Next button
    buttons.push(
      <button
        key="next"
        className={`px-3 py-1 rounded ${
          page === totalPages
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-gray-200 hover:bg-gray-300"
        }`}
        onClick={() => handlePageChange(page + 1)}
        disabled={page === totalPages || isLoading}
        aria-label="Página siguiente"
      >
        ›
      </button>
    );

    return (
      <nav
        className="flex justify-center items-center mt-6 space-x-2"
        aria-label="Paginación"
      >
        {buttons}
      </nav>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 text-body">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-title uppercase">Product Panel</h1>
        <CreateFragranceForm onFragranceCreated={handleFragranceCreated} />
      </div>

      <div className="relative mb-4">
        <input
          type="text"
          placeholder="Search by slug, id, name or brand"
          value={search}
          onChange={handleSearchChange}
          className="w-full border px-4 py-2 rounded text-body focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
          disabled={isLoading}
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <div className="animate-spin rounded-full h-4 w-4 border-2 border-gray-300 border-t-black"></div>
          </div>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <FragranceTable
        fragrances={fragrances}
        onFragranceUpdate={handleFragranceUpdate}
        isLoading={isLoading}
      />

      {renderPagination()}

      {!isLoading && fragrances.length === 0 && debouncedSearch && (
        <div className="text-center text-gray-500 mt-6">
          No se encontraron resultados para "{debouncedSearch}"
        </div>
      )}

      {!isLoading && fragrances.length > 0 && (
        <div className="text-center text-sm text-gray-600 mt-4">
          Página {page} de {totalPages}
          {debouncedSearch && ` • Buscando: "${debouncedSearch}"`}
        </div>
      )}
    </div>
  );
}
