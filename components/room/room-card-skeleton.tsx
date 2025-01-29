import { Card, CardContent } from "@/components/ui/card";

export function RoomCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="relative">
        {/* Skeleton for image */}
        <div className="w-full h-48 bg-gray-200 animate-pulse" />
        {/* Skeleton for date badge */}
        <div className="absolute top-4 left-4 bg-gray-200 animate-pulse w-16 h-6 rounded-full" />
      </div>
      <CardContent className="p-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            {/* Skeleton for icon */}
            <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />
            {/* Skeleton for title */}
            <div className="h-4 bg-gray-200 animate-pulse w-24 rounded" />
          </div>
          {/* Skeleton for subtitle */}
          <div className="h-3 bg-gray-200 animate-pulse w-32 rounded" />
        </div>
      </CardContent>
    </Card>
  );
}
