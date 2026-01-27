import { Skeleton } from "@/components/ui/skeleton";
import { Church } from "lucide-react";

/**
 * Full page loading fallback for React.lazy() routes
 */
export function PageLoading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4 animate-pulse">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
          <Church className="w-8 h-8 text-accent" />
        </div>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">A carregar...</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Content skeleton for lazy-loaded sections
 */
export function ContentSkeleton() {
  return (
    <div className="space-y-6 p-6">
      {/* Hero skeleton */}
      <Skeleton className="h-64 w-full rounded-lg" />
      
      {/* Content skeleton */}
      <div className="space-y-4">
        <Skeleton className="h-8 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
      
      {/* Cards skeleton */}
      <div className="grid md:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-40 w-full rounded-lg" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Admin page loading skeleton
 */
export function AdminPageLoading() {
  return (
    <div className="space-y-6">
      {/* Header skeleton */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-64" />
        </div>
        <Skeleton className="h-10 w-32" />
      </div>
      
      {/* Table skeleton */}
      <div className="border rounded-lg">
        <div className="p-4 border-b">
          <Skeleton className="h-10 w-full" />
        </div>
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="p-4 border-b last:border-0 flex items-center gap-4">
            <Skeleton className="h-6 w-6" />
            <Skeleton className="h-4 flex-1" />
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-8 w-20" />
          </div>
        ))}
      </div>
    </div>
  );
}
