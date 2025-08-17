import { SearchX } from "lucide-react";

export const EmptyState = ({ query }) => (
  <div className="text-center py-16 px-4 bg-gray-50 rounded-lg">
    <SearchX className="mx-auto h-12 w-12 text-gray-400" />
    <h3 className="mt-4 text-lg font-semibold text-gray-800">
      No hay resultados para "{query}"
    </h3>
    <p className="mt-2 text-sm text-gray-500">
      Prueba a buscar con otras palabras o revisa la ortografía.
    </p>
  </div>
);
