export default function HeaderSkeleton() {
  return (
    <header className="w-screen fixed top-0 left-0 shadow-lg z-[120] flex items-center justify-between bg-black text-white px-6 py-4">
      <div className="flex items-center gap-2">
        <div className="h-6 w-6 rounded bg-gray-700 animate-pulse" />
        <div className="h-5 w-40 rounded bg-gray-700 animate-pulse" />
      </div>
      <nav className="flex items-center gap-4 max-md:hidden">
        <div className="h-9 w-28 rounded bg-gray-700 animate-pulse" />
        <div className="h-9 w-28 rounded bg-gray-700 animate-pulse" />
      </nav>
      <div className="hidden max-md:flex items-center gap-4">
        <div className="h-6 w-6 rounded bg-gray-700 animate-pulse" />
      </div>
    </header>
  );
}
