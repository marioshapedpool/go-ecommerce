import { useState, useCallback, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trash2,
  Loader2,
} from "lucide-react";

export default function RecommendationCarousel({ pairs: initialPairs = [] }) {
  const [pairs, setPairs] = useState(initialPairs);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  if (pairs.length === 0) {
    return (
      <div
        className="text-center bg-gray-50 rounded-xl p-8 border border-dashed border-gray-200 mx-4"
        role="status"
        aria-live="polite"
      >
        <Sparkles
          className="mx-auto h-10 w-10 text-amber-400"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-lg font-medium text-gray-700">
          Tu Descubrimiento te Espera
        </h3>
        <p className="mt-2 text-sm text-gray-500">
          Usa el formulario para recibir tu primera recomendación personalizada.
        </p>
      </div>
    );
  }

  const currentPair = useMemo(() => pairs[currentIndex], [pairs, currentIndex]);
  const hasMultiplePairs = pairs.length > 1;

  const next = useCallback(() => {
    setCurrentIndex((prev) => (prev === pairs.length - 1 ? 0 : prev + 1));
  }, [pairs.length]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? pairs.length - 1 : prev - 1));
  }, [pairs.length]);

  const handleShowDeleteConfirm = useCallback(
    () => setShowConfirmDelete(true),
    []
  );
  const handleCancelDelete = useCallback(() => setShowConfirmDelete(false), []);

  async function handleDelete() {
    setIsDeleting(true);
    try {
      const idToDelete = currentPair.id;

      const res = await fetch("/api/user", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: idToDelete }),
      });

      if (!res.ok) {
        throw new Error(
          `Error al eliminar la recomendación: ${res.statusText}`
        );
      }

      const updatedPairs = pairs.filter((pair) => pair.id !== idToDelete);
      setPairs(updatedPairs);

      if (updatedPairs.length > 0) {
        setCurrentIndex((prevIndex) =>
          Math.min(prevIndex, updatedPairs.length - 1)
        );
      } else {
        setCurrentIndex(0);
      }
    } catch (err) {
      console.error("Fallo al eliminar la recomendación:", err);
    } finally {
      setShowConfirmDelete(false);
      setIsDeleting(false);
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6" aria-live="polite">
      <div className="relative">
        {/* Botones de Navegación - Solo visibles en desktop con múltiples items */}
        {hasMultiplePairs && (
          <>
            <button
              onClick={prev}
              aria-label="Recomendación anterior"
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 z-20 p-2 rounded-full bg-white hover:bg-gray-50 shadow-md transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
              disabled={isDeleting}
            >
              <ChevronLeft
                size={20}
                className="text-gray-600"
                aria-hidden="true"
              />
            </button>
            <button
              onClick={next}
              aria-label="Siguiente recomendación"
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 z-20 p-2 rounded-full bg-white hover:bg-gray-50 shadow-md transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:scale-100 disabled:cursor-not-allowed"
              disabled={isDeleting}
            >
              <ChevronRight
                size={20}
                className="text-gray-600"
                aria-hidden="true"
              />
            </button>
          </>
        )}

        {/* Contenedor de Conversación */}
        <div className="space-y-4">
          {/* Mensaje del Usuario */}
          <div className="flex justify-end">
            <div className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
              <div className="bg-blue-500 text-white rounded-2xl rounded-br-md px-4 py-3 shadow-sm">
                <p className="text-sm leading-relaxed">
                  {currentPair.prompt || "Sin descripción de preferencia"}
                </p>
              </div>
              <div className="text-xs text-gray-500 mt-1 text-right">Tú</div>
            </div>
          </div>

          {/* Respuesta del Sistema */}
          <div className="flex justify-start items-start gap-3">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-sm">
                <Sparkles className="w-4 h-4 text-white" aria-hidden="true" />
              </div>
            </div>
            <div className="max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-2xl flex-1">
              <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 shadow-sm">
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h3 className="text-sm font-medium text-gray-900">
                    Nuestra Recomendación
                  </h3>
                  <button
                    onClick={handleShowDeleteConfirm}
                    className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors p-1 rounded hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Eliminar esta recomendación"
                    disabled={isDeleting}
                  >
                    <Trash2 className="w-4.5 h-4.5" aria-hidden="true" />
                  </button>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {currentPair.recommendation}
                </p>
              </div>
              <div className="text-xs text-gray-500 mt-1">Asistente</div>
            </div>
          </div>
        </div>

        {/* Navegación Mobile y Puntos de Paginación */}
        {hasMultiplePairs && (
          <div className="mt-6 space-y-4">
            {/* Botones de navegación mobile */}
            <div className="flex md:hidden justify-center gap-4">
              <button
                onClick={prev}
                aria-label="Recomendación anterior"
                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isDeleting}
              >
                <ChevronLeft
                  size={18}
                  className="text-gray-600"
                  aria-hidden="true"
                />
              </button>
              <button
                onClick={next}
                aria-label="Siguiente recomendación"
                className="p-2 rounded-full bg-white border border-gray-200 hover:bg-gray-50 shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isDeleting}
              >
                <ChevronRight
                  size={18}
                  className="text-gray-600"
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Puntos de Paginación */}
            <div className="flex justify-center space-x-2">
              {pairs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Ir a la recomendación ${index + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 ${
                    index === currentIndex
                      ? "bg-amber-500 scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  disabled={isDeleting}
                />
              ))}
            </div>

            {/* Contador de conversaciones */}
            <div className="text-center text-xs text-gray-500">
              {currentIndex + 1} de {pairs.length} conversaciones
            </div>
          </div>
        )}

        {/* Modal de Confirmación de Eliminación */}
        {showConfirmDelete && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirm-delete-title"
            tabIndex="-1"
          >
            <div
              className="bg-white rounded-xl p-6 shadow-xl w-full max-w-sm mx-4"
              role="document"
            >
              <h3
                id="confirm-delete-title"
                className="text-lg font-semibold text-gray-800 mb-3"
              >
                ¿Eliminar conversación?
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Esta acción no se puede deshacer. Se eliminará permanentemente.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleCancelDelete}
                  className="flex-1 px-4 py-2 text-sm font-medium rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isDeleting}
                >
                  Cancelar
                </button>
                <button
                  onClick={handleDelete}
                  className="flex-1 px-4 py-2 text-sm font-medium rounded-lg bg-red-600 text-white hover:bg-red-700 transition flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={isDeleting}
                >
                  {isDeleting ? (
                    <>
                      <Loader2
                        className="animate-spin h-4 w-4"
                        aria-hidden="true"
                      />
                      Eliminando...
                    </>
                  ) : (
                    "Eliminar"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
