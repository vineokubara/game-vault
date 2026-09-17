import { Head, Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import {
    GameCatalogLayout,
    useLibraryActions,
} from '@/Components/GameCatalogLayout';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    developer: { id: number; name: string } | null;
    in_library: boolean;
    finished: boolean;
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

function Card({ game }: { game: Game }) {
    const { toggleLibrary, toggleFinished } = useLibraryActions(
        game.id,
        game.in_library,
        game.finished,
    );
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            <Link href={`/games/${game.id}`} className="block">
                <div className="aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                    {game.thumbnail ? (
                        <img
                            src={game.thumbnail}
                            alt={`${game.name} cover`}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full w-full items-end bg-gradient-to-br from-indigo-900 via-slate-800 to-neutral-950 p-4">
                            <span className="text-lg font-semibold text-white">
                                {game.name}
                            </span>
                        </div>
                    )}
                </div>
            </Link>
            <div className="flex flex-1 flex-col gap-2 p-3">
                <h2 className="line-clamp-2 text-sm font-semibold">
                    <Link
                        href={`/games/${game.id}`}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                        {game.name}
                    </Link>
                </h2>
                {game.developer && (
                    <p className="truncate text-xs text-neutral-500 dark:text-neutral-400">
                        {game.developer.name}
                    </p>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
                    <button
                        type="button"
                        onClick={toggleLibrary}
                        className="rounded-md bg-indigo-50 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:text-indigo-300"
                    >
                        {game.in_library ? 'Remove' : 'Add to library'}
                    </button>
                    {game.in_library && (
                        <button
                            type="button"
                            onClick={toggleFinished}
                            className="rounded-md px-2 py-1.5 text-xs text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                            {game.finished ? 'Finished' : 'Mark finished'}
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function Catalog({ games, meta, filters }: Props) {
    const { auth } = usePage().props as { auth: { user: unknown | null } };
    const [search, setSearch] = useState(filters.search);
    useEffect(() => {
        const value = search.trim();
        if (value === filters.search || (value.length > 0 && value.length < 3))
            return;
        const timer = setTimeout(
            () =>
                router.get('/catalog', value ? { search: value } : {}, {
                    preserveState: true,
                    replace: true,
                    only: ['games', 'meta', 'filters'],
                }),
            value ? 400 : 0,
        );
        return () => clearTimeout(timer);
    }, [search, filters.search]);
    function goToPage(page: number) {
        router.get(
            '/catalog',
            {
                ...(filters.search ? { search: filters.search } : {}),
                ...(page > 1 ? { page } : {}),
            },
            { preserveState: true, only: ['games', 'meta', 'filters'] },
        );
    }
    return (
        <>
            <Head title="Game Catalog" />
            <GameCatalogLayout>
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">
                            Game Catalog
                        </h1>
                    </div>
                    <div className="mb-6">
                        <label htmlFor="catalog-search" className="sr-only">
                            Search games
                        </label>
                        <input
                            id="catalog-search"
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search games..."
                            className="w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900"
                        />
                    </div>
                    {games.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                {games.map((game) => (
                                    <Card
                                        key={game.id}
                                        game={{
                                            ...game,
                                            in_library:
                                                !!auth.user && game.in_library,
                                        }}
                                    />
                                ))}
                            </div>
                            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                    Showing {meta.from}-{meta.to} of{' '}
                                    {meta.total}{' '}
                                    {meta.total === 1 ? 'game' : 'games'}
                                </p>
                                {meta.last_page > 1 && (
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                goToPage(meta.current_page - 1)
                                            }
                                            disabled={meta.current_page === 1}
                                            className="rounded-md px-3 py-1.5 text-sm disabled:opacity-40"
                                        >
                                            Prev
                                        </button>
                                        {Array.from(
                                            { length: meta.last_page },
                                            (_, index) => index + 1,
                                        ).map((page) => (
                                            <button
                                                key={page}
                                                type="button"
                                                onClick={() => goToPage(page)}
                                                className={`min-w-8 rounded-md px-2 py-1.5 text-sm ${page === meta.current_page ? 'bg-indigo-600 text-white' : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
                                            >
                                                {page}
                                            </button>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() =>
                                                goToPage(meta.current_page + 1)
                                            }
                                            disabled={
                                                meta.current_page ===
                                                meta.last_page
                                            }
                                            className="rounded-md px-3 py-1.5 text-sm disabled:opacity-40"
                                        >
                                            Next
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="rounded-xl border border-dashed border-neutral-300 py-24 text-center text-neutral-500 dark:border-neutral-700">
                            {filters.search
                                ? `No games found for "${filters.search}"`
                                : 'No games yet'}
                        </div>
                    )}
                </main>
            </GameCatalogLayout>
        </>
    );
}
