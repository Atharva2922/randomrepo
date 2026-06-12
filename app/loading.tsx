"use client";

import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="bg-[#FAF9F6] min-h-screen pt-40 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Skeleton */}
        <div className="flex flex-col items-center gap-6 mb-20 text-center">
           <Skeleton className="h-4 w-32" />
           <Skeleton className="h-16 w-96" />
           <Skeleton className="h-[1px] w-12" />
        </div>

        {/* Content Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
           {[1, 2, 3, 4, 5, 6].map((i) => (
             <div key={i} className="flex flex-col gap-6">
                <Skeleton className="aspect-[3/4] w-full" />
                <div className="flex flex-col items-center gap-3">
                   <Skeleton className="h-3 w-20" />
                   <Skeleton className="h-5 w-40" />
                   <Skeleton className="h-4 w-24" />
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
