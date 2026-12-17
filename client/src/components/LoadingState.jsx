export function SkeletonLine({ className = '' }) {
  return <div className={`skeleton h-3 ${className}`} aria-hidden="true" />;
}

export function CardGridSkeleton({ count = 4 }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Loading skills">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="rounded-card border border-line bg-surface p-5">
          <SkeletonLine className="w-1/2" />
          <SkeletonLine className="mt-3 w-full" />
          <SkeletonLine className="mt-2 w-4/5" />
          <SkeletonLine className="mt-5 w-1/3" />
        </div>
      ))}
    </div>
  );
}

export function DetailSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true" aria-label="Loading">
      <SkeletonLine className="h-6 w-2/3" />
      <SkeletonLine className="w-1/2" />
      <div className="mt-6 space-y-3 rounded-card border border-line bg-surface p-5">
        <SkeletonLine className="w-full" />
        <SkeletonLine className="w-11/12" />
        <SkeletonLine className="w-4/5" />
      </div>
    </div>
  );
}

export function AnswerSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Loading answer">
      <SkeletonLine className="h-6 w-3/4" />
      <SkeletonLine className="w-full" />
      <SkeletonLine className="w-full" />
      <SkeletonLine className="w-2/3" />
      <div className="skeleton mt-4 h-24 w-full" aria-hidden="true" />
    </div>
  );
}

export function SidebarSkeleton({ rows = 3 }) {
  return (
    <div className="space-y-2 px-2" aria-busy="true" aria-label="Loading navigation">
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonLine key={index} className="h-3 w-3/4" />
      ))}
    </div>
  );
}
