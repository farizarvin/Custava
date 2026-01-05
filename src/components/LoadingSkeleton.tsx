export default function LoadingSkeleton() {
    return (
        <div className="animate-pulse space-y-8 p-8">
            {/* Hero Skeleton */}
            <div className="h-screen flex flex-col items-center justify-center gap-6">
                <div className="skeleton h-20 w-64 rounded-2xl" />
                <div className="skeleton h-8 w-96 rounded-xl" />
                <div className="flex gap-8 mt-8">
                    <div className="skeleton h-48 w-48 rounded-2xl" />
                    <div className="skeleton h-48 w-48 rounded-2xl" />
                </div>
                <div className="skeleton h-14 w-48 rounded-full mt-8" />
            </div>

            {/* Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="skeleton h-48 rounded-2xl" />
                ))}
            </div>
        </div>
    );
}
