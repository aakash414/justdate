export function ChatHeaderSkeleton() {
  return (
    <>
      {/* Back button skeleton */}
      <div className="h-8 w-8 rounded-lg bg-gray-200 animate-pulse mr-2" />

      {/* Avatar skeleton */}
      <div className="h-10 w-10 rounded-full bg-gray-200 animate-pulse" />

      {/* Name skeleton */}
      <div className="ml-3">
        <div className="h-4 w-24 bg-gray-200 animate-pulse rounded" />
      </div>
    </>
  );
}
