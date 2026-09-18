import { Head, Link, router } from '@inertiajs/react';

import { Navbar } from '@/Components/Navbar';

type Category = {
    id: number;
    name: string;
    color: string | null;
    games_count: number;
};

type Props = { categories: Category[] };

export default function AdminCategoriesIndex({ categories }: Props) {
    function removeCategory(category: Category) {
        if (window.confirm(`Delete ${category.name}?`)) {
            router.delete(`/admin/categories/${category.id}`);
        }
    }

    return (
        <>
            <Head title="Admin - Categories" />
            <Navbar>
                <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                                Admin
                            </p>
                            <h1 className="mt-1 text-3xl font-bold tracking-tight">
                                Categories
                            </h1>
                        </div>
                        <Link
                            href="/admin/categories/create"
                            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                        >
                            Add category
                        </Link>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                        {categories.length > 0 ? (
                            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                {categories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="flex items-center gap-4 px-4 py-3"
                                    >
                                        <span
                                            className="h-4 w-4 shrink-0 rounded-full"
                                            style={{
                                                backgroundColor:
                                                    category.color ?? '#a3a3a3',
                                            }}
                                        />
                                        <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                                            {category.name}
                                        </span>
                                        <span className="text-xs text-neutral-500">
                                            {category.games_count}{' '}
                                            {category.games_count === 1
                                                ? 'game'
                                                : 'games'}
                                        </span>
                                        <Link
                                            href={`/admin/categories/${category.id}/edit`}
                                            className="rounded-md px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeCategory(category)
                                            }
                                            className="rounded-md px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center text-neutral-500">
                                No categories yet
                            </div>
                        )}
                    </div>
                </main>
            </Navbar>
        </>
    );
}
