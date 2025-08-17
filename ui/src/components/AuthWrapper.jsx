export default function AuthWrapper({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-[#f8f7f5] flex items-center justify-center font-body px-4 py-12">
      <div className="w-full max-w-lg bg-white border border-neutral-200 shadow p-8 rounded-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-title text-neutral-800 mb-2">{title}</h1>
          <p className="text-sm text-neutral-500">{subtitle}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
