import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardSkeleton() {
    return (
        <div className="h-screen lg:grid lg:grid-cols-[250px_minmax(0,1fr)]">
            {/* Desktop sidebar */}
            <aside className="hidden lg:flex flex-col bg-muted border-r p-4">
                <div className="border-b pb-5">
                    <Skeleton className="h-7 w-32" />
                </div>

                <div className="flex-1 space-y-5 py-5">
                    <Skeleton className="h-3 w-20" />

                    {[1, 2, 3, 4].map((item) => (
                        <Skeleton key={item} className="h-9 w-full" />
                    ))}
                </div>

                {/* User profile */}
                <div className="border-t pt-4 flex items-center gap-3">
                    <Skeleton className="size-10 rounded-full" />

                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-3 w-16" />
                    </div>

                    <Skeleton className="size-8 rounded-md" />
                </div>
            </aside>

            {/* Mobile header */}
            <header className="flex h-16 items-center gap-3 border-b px-4 lg:hidden">
                <Skeleton className="size-8 rounded-md" />
                <Skeleton className="h-4 w-28" />
            </header>

            {/* Main content */}
            <section className="flex min-h-screen min-w-0 flex-col">
                <main className="flex-1 space-y-6 overflow-hidden p-4 md:p-6">
                    {/* Page heading */}
                    <div className="space-y-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-4 w-64 max-w-full" />
                    </div>

                    {/* Statistic cards */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="h-28 rounded-xl border bg-card p-4"
                            >
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="mt-5 h-7 w-16" />
                            </div>
                        ))}
                    </div>

                    {/* Main content placeholder */}
                    <div className="space-y-4 rounded-xl border bg-card p-4 md:p-6">
                        <Skeleton className="h-5 w-40" />

                        <div className="space-y-3 pt-3">
                            {[1, 2, 3, 4, 5].map((item) => (
                                <Skeleton
                                    key={item}
                                    className="h-10 w-full rounded-md"
                                />
                            ))}
                        </div>
                    </div>
                </main>
            </section>
        </div>
    );
}
