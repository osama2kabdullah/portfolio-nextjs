import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="space-y-4 mb-12">
        <Skeleton variant="heading" />
        <Skeleton variant="text" className="w-1/2" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <Skeleton variant="card" className="h-96" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton variant="card" className="h-32" />
            <Skeleton variant="card" className="h-32" />
          </div>
        </div>
        <Skeleton variant="card" className="h-[630px]" />
      </div>
    </div>
  );
}
