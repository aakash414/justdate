export function MessageCardSkeleton() {
  return (
    <div className="flex items-center gap-3 p-4 rounded-3xl">
      {/* Skeleton for avatar */}
      <div className="h-12 w-12 rounded-full bg-gray-200 animate-pulse" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          {/* Skeleton for name */}
          <div className="h-4 bg-gray-200 animate-pulse w-24 rounded" />
          {/* Skeleton for time */}
          <div className="h-3 bg-gray-200 animate-pulse w-10 rounded" />
        </div>
        <div className="mt-2">
          {/* Skeleton for message or badge */}
          <div className="h-3 bg-gray-200 animate-pulse w-32 rounded" />
        </div>
      </div>
    </div>
  );
}
