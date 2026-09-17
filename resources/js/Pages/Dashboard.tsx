import { Head, Link, usePage } from '@inertiajs/react';
import { GameCatalogLayout } from '@/Components/GameCatalogLayout';

type Props = {
    stats: {
        total_games: number;
        finished_games: number;
        categories_count: number;
    };
    category_breakdown: { name: string; count: number; color: string | null }[];
};

export default function Dashboard({ stats, category_breakdown }: Props) {
    const { auth } = usePage().props as {
        auth: { user: { is_admin?: boolean } };
    };
    const finishedPercent = stats.total_games
        ? Math.round((stats.finished_games / stats.total_games) * 100)
        : 0;
    return (
        <>
            <Head title="Dashboard" />
            <GameCatalogLayout>
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <div className="mb-8">
                        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                            {auth.user.is_admin
                                ? 'Admin overview'
                                : 'Your library'}
                        </p>
                        <h1 className="mt-1 text-3xl font-bold tracking-tight">
                            Dashboard
                        </h1>
                    </div>
                    <div className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
                        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-neutral-500">
                                In library
                            </p>
                            <p className="mt-1 text-3xl font-bold">
                                {stats.total_games}
                            </p>
                        </div>
                        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-neutral-500">Finished</p>
                            <p className="mt-1 text-3xl font-bold">
                                {stats.finished_games}
                            </p>
                            <p className="mt-1 text-xs text-neutral-400">
                                {finishedPercent}% completed
                            </p>
                        </div>
                        <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <p className="text-sm text-neutral-500">
                                Categories
                            </p>
                            <p className="mt-1 text-3xl font-bold">
                                {stats.categories_count}
                            </p>
                        </div>
                    </div>
                    {category_breakdown.length > 0 ? (
                        <section className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                            <h2 className="font-semibold">
                                Categories breakdown
                            </h2>
                            <div className="mt-6 space-y-4">
                                {category_breakdown.map((category) => (
                                    <div key={category.name}>
                                        <div className="mb-1 flex justify-between text-sm">
                                            <span>{category.name}</span>
                                            <span className="text-neutral-500">
                                                {category.count}
                                            </span>
                                        </div>
                                        <div className="h-2 rounded-full bg-neutral-100 dark:bg-neutral-800">
                                            <div
                                                className="h-2 rounded-full bg-indigo-600"
                                                style={{
                                                    width: `${Math.min(100, (category.count / Math.max(...category_breakdown.map((item) => item.count))) * 100)}%`,
                                                    backgroundColor:
                                                        category.color ??
                                                        undefined,
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ) : (
                        <div className="rounded-xl border border-dashed border-neutral-300 py-24 text-center text-neutral-500 dark:border-neutral-700">
                            <p>Your library is empty</p>
                            <Link
                                href="/catalog"
                                className="mt-4 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                            >
                                Browse catalog
                            </Link>
                        </div>
                    )}
                </main>
            </GameCatalogLayout>
        </>
    );
}
