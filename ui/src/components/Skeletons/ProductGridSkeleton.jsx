const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="bg-gray-200 aspect-square rounded-lg"></div>
    <div className="h-4 bg-gray-200 rounded-md w-3/4 mt-2"></div>
    <div className="h-3 bg-gray-200 rounded-md w-1/2 mt-1"></div>
  </div>
);

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);
