import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

import { GameCard, type GameCardData } from '@/Components/GameCard';
import { Navbar } from '@/Components/Navbar';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    developer: { id: number; name: string } | null;
    in_library: boolean;
    finished: boolean;
};

type Category = {
    id: number;
    name: string;
    color: string;
};

type Platform = {
    id: number;
    name: string;
};

type Props = {
    games: Game[];
    allCategories: Category[];
    allPlatforms: Platform[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search: string;
        categories: string[];
        platform: string;
    };
};

export default function Catalog({
    games,
    allCategories,
    allPlatforms,
    meta,
    filters,
}: Props) {
    const { auth } = usePage().props as { auth: { user: unknown | null } };
    const [search, setSearch] = useState(filters.search);
    const [categories, setCategories] = useState(filters.categories);
    const [platform, setPlatform] = useState(filters.platform);

    useEffect(() => {
        const value = categories;
        if (JSON.stringify(value) === JSON.stringify(filters.categories))
            return;
        const timer = setTimeout(
            () =>
                router.get(
                    '/catalog',
                    value ? { ...filters, categories: value } : {},
                    {
                        preserveState: true,
                        replace: true,
                        only: ['games', 'allCategories', 'meta', 'filters'],
                    },
                ),
            400,
        );
        return () => clearTimeout(timer);
    }, [categories, filters.categories]);

    useEffect(() => {
        const value = platform;
        if (value === filters.platform) return;
        const timer = setTimeout(
            () =>
                router.get(
                    '/catalog',
                    value ? { ...filters, platform: value } : {},
                    {
                        preserveState: true,
                        replace: true,
                        only: ['games', 'allCategories', 'meta', 'filters'],
                    },
                ),
            400,
        );
        return () => clearTimeout(timer);
    }, [platform, filters.platform]);

    useEffect(() => {
        const value = search.trim();
        if (value === filters.search || (value.length > 0 && value.length < 3))
            return;
        const timer = setTimeout(
            () =>
                router.get(
                    '/catalog',
                    value ? { ...filters, search: value } : {},
                    {
                        preserveState: true,
                        replace: true,
                        only: ['games', 'allCategories', 'meta', 'filters'],
                    },
                ),
            value ? 400 : 0,
        );
        return () => clearTimeout(timer);
    }, [search, filters.search]);

    function goToPage(page: number) {
        router.get(
            '/catalog',
            {
                ...(filters.search ? { search: filters.search } : {}),
                ...(filters.categories
                    ? { categories: filters.categories }
                    : {}),
                ...(filters.platform ? { platform: filters.platform } : {}),
                ...(page > 1 ? { page } : {}),
            },
            {
                preserveState: true,
                only: [
                    'games',
                    'allCategories',
                    'allPlatforms',
                    'meta',
                    'filters',
                ],
            },
        );
    }
    return (
        <>
            <Head title="Game Catalog" />
            <Navbar>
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
                        <button
                            type="button"
                            onClick={() => setSearch('')}
                            className="mt-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            Clear
                        </button>
                    </div>
                    <div className="mb-6">
                        {allCategories.map((category) => (
                            <label key={category.id} className="mr-4">
                                <input
                                    type="radio"
                                    name="category"
                                    value={category.id}
                                    checked={filters.categories.includes(
                                        String(category.id),
                                    )}
                                    onClick={() => {
                                        if (
                                            !filters.categories.includes(
                                                String(category.id),
                                            )
                                        ) {
                                            setCategories([
                                                ...filters.categories,
                                                String(category.id),
                                            ]);
                                        } else {
                                            setCategories(
                                                filters.categories.filter(
                                                    (id) =>
                                                        id !==
                                                        String(category.id),
                                                ),
                                            );
                                        }
                                    }}
                                />
                                {category.name}
                            </label>
                        ))}
                        <button
                            type="button"
                            onClick={() => setCategories([])}
                            className="mt-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            Clear
                        </button>
                    </div>
                    <div className="mb-6">
                        {allPlatforms.map((platform) => (
                            <label key={platform.id} className="mr-4">
                                <input
                                    type="radio"
                                    name="platform"
                                    value={platform.id}
                                    checked={
                                        filters.platform === String(platform.id)
                                    }
                                    onChange={(event) =>
                                        setPlatform(String(platform.id))
                                    }
                                />
                                {platform.name}
                            </label>
                        ))}
                        <button
                            type="button"
                            onClick={() => setPlatform('')}
                            className="mt-2 rounded-lg border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            Clear
                        </button>
                    </div>
                    {games.length > 0 ? (
                        <>
                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                {games.map((game) => (
                                    <GameCard
                                        key={game.id}
                                        game={
                                            {
                                                ...game,
                                                in_library:
                                                    !!auth.user &&
                                                    game.in_library,
                                            } as GameCardData
                                        }
                                        canAdd={!auth.user?.is_admin}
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
                                : filters.categories.length > 0
                                  ? 'No games found for this category'
                                  : 'No games yet'}
                        </div>
                    )}
                </main>
            </Navbar>
        </>
    );
}
