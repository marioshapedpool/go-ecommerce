import { useState, useCallback } from "react";
import { Outlet, useSearchParams } from "react-router-dom";
import { X, SlidersHorizontal } from "lucide-react";
import FilterSidebar from "../fragrance/FilterSidebar";

const ActiveFilters = ({ params, onUpdate, onClear }) => {
  if (params.toString() === "") return null;

  return (
    <div className="mb-6 pb-4 border-b border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-gray-700">Filtros activos:</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {Array.from(params.entries()).map(([key, value]) => (
          <span
            key={key}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800"
          >
            <span className="capitalize">{key.replace("_", " ")}:</span>&nbsp;
            {value}
            <button
              onClick={() => onUpdate(key, "")}
              className="ml-1.5 flex-shrink-0 text-amber-600 hover:text-amber-800"
            >
              <X size={14} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default function SearchLayout() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const updateQuery = useCallback(
    (key, value) => {
      const params = new URLSearchParams(searchParams);
      if (!value || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
      setSearchParams(params, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const clearFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  return (
    <div>
      <img
        src="https://i.imgur.com/ylzrOxp.png"
        alt="fragrance-banner"
        className="w-full"
      />

      <div className="bg-gray-50 flex max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hidden lg:block lg:flex-shrink-0 pt-6">
          <FilterSidebar
            searchParams={searchParams}
            updateQuery={updateQuery}
            clearFilters={clearFilters}
          />
        </div>

        {isFilterOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            onClick={() => setIsFilterOpen(false)}
          >
            <div
              className="fixed inset-y-0 left-0 max-w-xs w-full bg-white z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsFilterOpen(false)}
                className="absolute top-4 right-4 text-gray-500"
              >
                <X />
              </button>
              <FilterSidebar
                searchParams={searchParams}
                updateQuery={updateQuery}
                clearFilters={clearFilters}
              />
            </div>
          </div>
        )}

        <main className="flex-1 min-w-0">
          <div className="p-4 sm:p-6">
            <button
              onClick={() => setIsFilterOpen(true)}
              className="lg:hidden mb-4 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <SlidersHorizontal size={16} /> Mostrar Filtros
            </button>
            <ActiveFilters
              params={searchParams}
              onUpdate={updateQuery}
              onClear={clearFilters}
            />
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
