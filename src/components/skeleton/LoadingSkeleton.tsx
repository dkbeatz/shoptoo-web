export default function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Header Skeleton */}
      <div className="h-16 bg-gray-200 rounded mb-6"></div>
      
      {/* Hero Skeleton */}
      <div className="h-96 bg-gray-200 rounded-2xl mb-12"></div>
      
      {/* Flash Deals Skeleton */}
      <div className="mb-16">
        <div className="h-8 bg-gray-200 rounded w-48 mb-6"></div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-80 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </div>
      
      {/* Categories Skeleton */}
      <div className="mb-16">
        <div className="h-8 bg-gray-200 rounded w-64 mb-6"></div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    </div>
  )
}