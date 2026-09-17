import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { GameCatalogLayout } from '@/Components/GameCatalogLayout';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    developer: string | null;
    categories: { name: string; color: string | null }[];
};
type Props = {
    games: Game[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: { search: string };
};

export default function AdminGamesIndex({ games, meta, filters }: Props) {
    const [search, setSearch] = useState(filters.search);
    function submitSearch(value: string) {
        setSearch(value);
        router.get('/admin/games', value ? { search: value } : {}, {
            preserveState: true,
            replace: true,
            only: ['games', 'meta', 'filters'],
        });
    }
    return (
        <>
            <Head title="Admin - Games" />
            <GameCatalogLayout>
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                                Admin
                            </p>
                            <h1 className="mt-1 text-3xl font-bold tracking-tight">
                                Game Catalog
                            </h1>
                        </div>
                        <Link
                            href="/admin/games/create"
                            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            Add game
                        </Link>
                    </div>
                    <input
                        value={search}
                        onChange={(event) => submitSearch(event.target.value)}
                        placeholder="Search games..."
                        className="mb-6 w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm dark:border-neutral-700 dark:bg-neutral-900"
                    />
                    <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                        {games.length > 0 ? (
                            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                                {games.map((game) => (
                                    <div
                                        key={game.id}
                                        className="flex items-center gap-4 px-4 py-3"
                                    >
                                        <div className="h-12 w-9 shrink-0 overflow-hidden rounded-md bg-neutral-100 dark:bg-neutral-800">
                                            {game.thumbnail && (
                                                <img
                                                    src={game.thumbnail}
                                                    alt=""
                                                    className="h-full w-full object-cover"
                                                />
                                            )}
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-semibold">
                                                {game.name}
                                            </p>
                                            <p className="truncate text-xs text-neutral-500">
                                                {game.developer ??
                                                    'No developer'}
                                            </p>
                                        </div>
                                        <span className="hidden text-xs text-neutral-400 lg:block">
                                            {game.release_date ??
                                                'No release date'}
                                        </span>
                                        <Link
                                            href={`/admin/games/${game.id}/edit`}
                                            className="rounded-md px-3 py-1.5 text-sm text-indigo-600 hover:bg-indigo-50"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                router.delete(
                                                    `/admin/games/${game.id}`,
                                                )
                                            }
                                            className="rounded-md px-3 py-1.5 text-sm text-red-600 hover:bg-red-50"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="py-20 text-center text-neutral-500">
                                No games yet
                            </div>
                        )}
                    </div>
                    <p className="mt-4 text-sm text-neutral-500">
                        Showing {meta.from}-{meta.to} of {meta.total} games
                    </p>
                    {meta.last_page > 1 && (
                        <div className="mt-3 flex gap-2">
                            {Array.from(
                                { length: meta.last_page },
                                (_, index) => index + 1,
                            ).map((page) => (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() =>
                                        router.get('/admin/games', {
                                            page,
                                            ...(filters.search
                                                ? { search: filters.search }
                                                : {}),
                                        })
                                    }
                                    className={`rounded-md px-3 py-1.5 text-sm ${page === meta.current_page ? 'bg-indigo-600 text-white' : 'bg-neutral-100 dark:bg-neutral-800'}`}
                                >
                                    {page}
                                </button>
                            ))}
                        </div>
                    )}
                </main>
            </GameCatalogLayout>
        </>
    );
}
