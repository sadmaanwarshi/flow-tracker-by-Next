export default function DashboardSkeleton() {
  return (
    <div className="p-6 space-y-10 bg-gray-50 min-h-screen w-full">
      {/* ================= HEADER SKELETON ================= */}
      <header className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between animate-pulse">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-200"></div>
          <div className="space-y-2">
            <div className="h-4 w-24 bg-gray-200 rounded"></div>
            <div className="h-3 w-32 bg-gray-200 rounded"></div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block space-y-2 text-right">
            <div className="h-4 w-20 bg-gray-200 rounded ml-auto"></div>
            <div className="h-3 w-16 bg-gray-200 rounded ml-auto"></div>
          </div>
          <div className="w-10 h-10 rounded-full bg-gray-200"></div>
          <div className="w-20 h-10 rounded-full bg-gray-200"></div>
        </div>
      </header>

      {/* ================= HERO CARD SKELETON ================= */}
      <div className="max-w-7xl mx-auto relative bg-gray-200 rounded-3xl shadow-sm p-8 h-48 animate-pulse"></div>

      {/* ================= PHASES SKELETON ================= */}
      <div className="max-w-7xl mx-auto">
        <div className="h-5 w-32 bg-gray-200 rounded mb-4 animate-pulse"></div>
        <div className="grid md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-2xl animate-pulse"></div>
          ))}
        </div>
      </div>
    </div>
  );
}