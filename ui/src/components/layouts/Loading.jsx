export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center h-[60vh] space-y-4">
      <div className="w-18 h-18 border-4 border-gray-300 border-t-gray-500 rounded-full animate-spin"></div>
      <p className="text-gray-600 text-lg font-medium">Cargando...</p>
    </div>
  );
}
