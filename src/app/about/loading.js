import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="space-y-4 mb-12">
        <Skeleton variant="heading" />
        <Skeleton variant="text" className="w-1/2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <Skeleton variant="image" className="aspect-square" />
        </div>
        <div className="lg:col-span-3 space-y-4">
          <Skeleton variant="heading" />
          <Skeleton variant="text" />
          <Skeleton variant="text" />
          <Skeleton variant="text" className="w-3/4" />
          <Skeleton variant="text" />
          <Skeleton variant="text" className="w-2/3" />
        </div>
      </div>
    </div>
  );
}
