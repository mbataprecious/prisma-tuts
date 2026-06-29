export default function Loading() {
  return (
    <div className="pt-20 grid md:grid-cols-2 gap-8 max-w-6xl mx-auto py-12 px-4">
      {/* Product view skeleton */}
      <div className="space-y-6">
        <div className="aspect-square w-full rounded-lg bg-gray-200 animate-pulse dark:bg-gray-800" />
        <div className="space-y-3">
          <div className="h-8 w-3/4 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-6 w-1/4 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
          <div className="h-4 w-5/6 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        </div>
      </div>

      {/* Reviews skeleton */}
      <div className="flex flex-col gap-y-5">
        <div className="h-8 w-48 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        <div className="grid gap-5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="space-y-3 rounded-lg border p-4 dark:border-gray-800"
            >
              <div className="flex items-center gap-2">
                <div className="h-10 w-10 rounded-full bg-gray-200 animate-pulse dark:bg-gray-800" />
                <div className="h-4 w-32 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
              </div>
              <div className="h-4 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
              <div className="h-4 w-4/5 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
            </div>
          ))}
        </div>
      </div>

      {/* Add review skeleton */}
      <div className="md:col-span-2 space-y-4">
        <div className="h-6 w-40 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        <div className="h-32 w-full rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
        <div className="h-10 w-32 rounded bg-gray-200 animate-pulse dark:bg-gray-800" />
      </div>
    </div>
  );
}
