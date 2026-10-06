import { Head, Link, router } from '@inertiajs/react';

import { Navbar } from '@/Components/Navbar';
import type {
    AdminPlatformListItem,
    AdminPlatformsIndexPageProps,
} from '@/types/admin';

export default function PlatformsIndex({
    platforms,
}: AdminPlatformsIndexPageProps) {
    function removePlatform(platform: AdminPlatformListItem) {
        if (window.confirm(`Delete ${platform.name}?`)) {
            router.delete(`/admin/platforms/${platform.id}`);
        }
    }

    return (
        <>
            <Head title="Admin - Platforms" />
            <Navbar>
                <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <h1 className="mt-1 text-3xl font-bold tracking-tight">
                            Platforms
                        </h1>
                        <Link
                            href="/admin/platforms/create"
                            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                        >
                            Add Platform
                        </Link>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                        {platforms.length > 0 ? (
                            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                {platforms.map((platform) => (
                                    <div
                                        key={platform.id}
                                        className="flex flex-wrap items-center gap-3 px-4 py-3"
                                    >
                                        <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                                            {platform.name}
                                        </span>
                                        <span className="text-xs text-neutral-500">
                                            {platform.games_count}{' '}
                                            {platform.games_count === 1
                                                ? 'game'
                                                : 'games'}
                                        </span>
                                        <Link
                                            href={`/admin/platforms/${platform.id}/edit`}
                                            className="rounded-md px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-950/30"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removePlatform(platform)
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
                                No platforms yet
                            </div>
                        )}
                    </div>
                </main>
            </Navbar>
        </>
    );
}
