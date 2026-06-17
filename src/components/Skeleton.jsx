export default function Skeleton({ className = "", variant = "text" }) {
  const variants = {
    text: "h-4 w-full",
    heading: "h-8 w-3/4",
    image: "h-48 w-full",
    avatar: "h-12 w-12 rounded-none",
    card: "h-64 w-full",
    button: "h-10 w-32",
  };

  return (
    <div
      className={`skeleton ${variants[variant] || variants.text} ${className}`}
      role="status"
      aria-label="Loading..."
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-card rounded-none border border-card-border overflow-hidden">
      <Skeleton variant="image" className="rounded-none" />
      <div className="p-5 space-y-3">
        <Skeleton variant="text" className="w-20 h-5" />
        <Skeleton variant="heading" />
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-2/3" />
      </div>
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="space-y-4 mb-12">
        <Skeleton variant="heading" className="mx-auto" />
        <Skeleton variant="text" className="w-1/2 mx-auto" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
        <CardSkeleton />
      </div>
    </div>
  );
}
