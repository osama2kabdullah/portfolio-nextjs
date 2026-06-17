import Skeleton from "@/components/Skeleton";

export default function Loading() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <Skeleton variant="text" className="w-24 mb-4" />
      <Skeleton variant="heading" className="mb-2" />
      <Skeleton variant="heading" className="w-2/3 mb-4" />
      <Skeleton variant="text" className="w-40 mb-12" />
      <div className="space-y-4">
        <Skeleton variant="text" />
        <Skeleton variant="text" />
        <Skeleton variant="text" className="w-3/4" />
        <Skeleton variant="text" />
        <Skeleton variant="text" />
      </div>
    </div>
  );
}
