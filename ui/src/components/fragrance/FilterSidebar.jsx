import { useBrands } from "../hooks/useBrands";
import { useDebounce } from "../hooks/useDebounce";
import { useState, useEffect, useCallback, useMemo } from "react";

// Constantes
const GENDER_OPTIONS = [
  { value: "male", label: "Hombre" },
  { value: "female", label: "Mujer" },
  { value: "unisex", label: "Unisex" },
];

const PRICE_DEBOUNCE_DELAY = 500;

const FilterField = ({ children, label, id, className = "" }) => (
  <div className={`space-y-2 ${className}`}>
    <label htmlFor={id} className="block text-sm font-semibold text-gray-800">
      {label}
    </label>
    {children}
  </div>
);

const SelectFilter = ({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  disabled = false,
  className = "",
}) => {
  const handleChange = useCallback(
    (e) => {
      onChange(id, e.target.value);
    },
    [id, onChange]
  );

  return (
    <FilterField label={label} id={id} className={className}>
      <select
        id={id}
        value={value}
        onChange={handleChange}
        disabled={disabled}
        className="w-full text-sm px-4 py-3 border border-gray-300 rounded-xl bg-white
                   focus:ring-2 focus:ring-amber-500 focus:border-amber-500 
                   transition-all duration-200 hover:border-gray-400
                   disabled:bg-gray-50 disabled:cursor-not-allowed"
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FilterField>
  );
};

const FilterSkeleton = () => (
  <div className="space-y-2 animate-pulse">
    <div className="h-4 bg-gray-200 rounded w-16"></div>
    <div className="h-12 bg-gray-200 rounded-xl"></div>
  </div>
);

const FilterError = ({ message }) => (
  <div className="p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl">
    <span className="font-medium">Error:</span> {message}
  </div>
);

const BrandFilterSection = ({ value, onChange }) => {
  const { brands, loading, error } = useBrands();

  const brandOptions = useMemo(
    () => brands.map((brand) => ({ value: brand, label: brand })),
    [brands]
  );

  if (error) {
    return <FilterError message={error} />;
  }

  if (loading) {
    return <FilterSkeleton />;
  }

  return (
    <SelectFilter
      id="brand"
      label="Brand"
      value={value}
      onChange={onChange}
      options={brandOptions}
      placeholder="Todas las marcas"
    />
  );
};

const PriceInput = ({
  id,
  value,
  onChange,
  placeholder,
  min = "0",
  className = "",
}) => (
  <input
    id={id}
    type="number"
    placeholder={placeholder}
    min={min}
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className={`w-full text-sm px-4 py-3 border border-gray-300 rounded-xl
                focus:ring-2 focus:ring-amber-500 focus:border-amber-500
                transition-all duration-200 hover:border-gray-400
                [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none 
                [&::-webkit-inner-spin-button]:appearance-none ${className}`}
  />
);

const PriceRangeSection = ({
  minPriceInput,
  maxPriceInput,
  onMinPriceChange,
  onMaxPriceChange,
}) => (
  <FilterField label="Rango de Precio" id="price-range">
    <div className="grid grid-cols-2 gap-4">
      <PriceInput
        id="min_price"
        value={minPriceInput}
        onChange={onMinPriceChange}
        placeholder="Precio mín."
      />
      <PriceInput
        id="max_price"
        value={maxPriceInput}
        onChange={onMaxPriceChange}
        placeholder="Precio máx."
      />
    </div>
  </FilterField>
);

const SidebarHeader = ({ onClearFilters, hasActiveFilters }) => (
  <div className="flex items-center justify-between pb-6 border-b border-gray-200">
    <h2 className="text-xl font-bold text-gray-900">Filtros</h2>
    {hasActiveFilters && (
      <button
        onClick={onClearFilters}
        className="text-sm text-amber-600 hover:text-amber-700 font-medium
                   transition-colors duration-200 hover:underline"
      >
        Limpiar todo
      </button>
    )}
  </div>
);

export default function FilterSidebar({
  searchParams,
  updateQuery,
  clearFilters,
}) {
  const [minPriceInput, setMinPriceInput] = useState(
    searchParams.get("min_price") || ""
  );
  const [maxPriceInput, setMaxPriceInput] = useState(
    searchParams.get("max_price") || ""
  );

  const debouncedMinPrice = useDebounce(minPriceInput, PRICE_DEBOUNCE_DELAY);
  const debouncedMaxPrice = useDebounce(maxPriceInput, PRICE_DEBOUNCE_DELAY);

  const hasActiveFilters = useMemo(() => {
    return Array.from(searchParams.entries()).some(
      ([key, value]) => value && key !== "page" && key !== "search"
    );
  }, [searchParams]);

  const handleMinPriceChange = useCallback((value) => {
    setMinPriceInput(value);
  }, []);

  const handleMaxPriceChange = useCallback((value) => {
    setMaxPriceInput(value);
  }, []);

  useEffect(() => {
    const currentMinPrice = searchParams.get("min_price") || "";
    const currentMaxPrice = searchParams.get("max_price") || "";

    if (minPriceInput !== currentMinPrice) {
      setMinPriceInput(currentMinPrice);
    }
    if (maxPriceInput !== currentMaxPrice) {
      setMaxPriceInput(currentMaxPrice);
    }
  }, [searchParams]);

  useEffect(() => {
    updateQuery("min_price", debouncedMinPrice);
  }, [debouncedMinPrice, updateQuery]);

  useEffect(() => {
    updateQuery("max_price", debouncedMaxPrice);
  }, [debouncedMaxPrice, updateQuery]);

  return (
    <aside className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-6 h-full">
        <SidebarHeader
          onClearFilters={clearFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="space-y-8 pt-6">
          <BrandFilterSection
            value={searchParams.get("brand") || ""}
            onChange={updateQuery}
          />

          <SelectFilter
            id="gender"
            label="Gender"
            value={searchParams.get("gender") || ""}
            onChange={updateQuery}
            options={GENDER_OPTIONS}
            placeholder="Todos los géneros"
          />

          <PriceRangeSection
            minPriceInput={minPriceInput}
            maxPriceInput={maxPriceInput}
            onMinPriceChange={handleMinPriceChange}
            onMaxPriceChange={handleMaxPriceChange}
          />
        </div>

        {hasActiveFilters && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex items-center gap-2 text-sm text-amber-700">
              <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
              <span className="font-medium">Filtros aplicados</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
