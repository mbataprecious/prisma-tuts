export default function Loading() {
  return (
    <div className="grid md:grid-cols-[300px_1fr] gap-8 px-4 md:px-8 py-20">
      {/* Filters skeleton */}
      <div className="bg-white rounded-lg shadow-sm dark:bg-gray-950 p-6 space-y-6 h-fit">
        <div className="h-6 w-32 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-5/6 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-4/5 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        </div>
        <div className="space-y-3">
          <div className="h-4 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-5/6 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-4/5 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        </div>
        <div className="h-10 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
      </div>

      {/* Product grid skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-lg border bg-white dark:bg-gray-950 dark:border-gray-800 overflow-hidden"
          >
            <div className="aspect-square w-full bg-gray-200 animate-pulse dark:bg-gray-800" />
            <div className="p-4 space-y-3">
              <div className="h-5 w-3/4 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
              <div className="h-4 w-1/3 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, j) => (
                  <div
                    key={j}
                    className="h-4 w-4 rounded-full bg-gray-200 animate-pulse dark:bg-gray-800"
                  />
                ))}
              </div>
              <div className="h-9 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
