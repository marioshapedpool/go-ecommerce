export function RecommendationSkeleton() {
  return (
    <article className="animate-pulse">
      <div className="mx-12 bg-gray-50 rounded-2xl shadow-sm border border-gray-100 p-8">
        {/* Placeholder para el prompt del usuario */}
        <div className="h-4 bg-gray-200 rounded-md w-3/4 mb-1"></div>
        <div className="h-4 bg-gray-200 rounded-md w-1/2"></div>

        {/* Placeholder para el divisor */}
        <div className="w-16 h-px bg-gray-200 my-6"></div>

        <div>
          {/* Placeholder para el título de la recomendación */}
          <div className="h-5 bg-gray-300 rounded-md w-1/3 mb-3"></div>

          {/* Placeholder para la caja de recomendación */}
          <div className="bg-gray-100 rounded-xl p-6">
            <div className="h-4 bg-gray-200 rounded-md w-full mb-3"></div>
            <div className="h-4 bg-gray-200 rounded-md w-full mb-3"></div>
            <div className="h-4 bg-gray-200 rounded-md w-5/6"></div>
          </div>
        </div>
      </div>

      {/* Placeholder para los puntos de paginación */}
      <div className="flex justify-center mt-6 space-x-2">
        <div className="w-2.5 h-2.5 bg-gray-200 rounded-full"></div>
        <div className="w-2.5 h-2.5 bg-gray-200 rounded-full"></div>
        <div className="w-2.5 h-2.5 bg-gray-200 rounded-full"></div>
      </div>
    </article>
  );
}
