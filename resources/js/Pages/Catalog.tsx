import { Head, router, usePage } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';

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
    color: string | null;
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
        categories: (number | string)[];
        platform: number | string | '';
    };
};

const filterSearchInputClass =
    'w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm outline-none placeholder:text-neutral-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:placeholder:text-neutral-500';
const filterListClass =
    'mt-2 max-h-56 overflow-y-auto rounded-md border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900';
const filterOptionClass =
    'flex min-h-10 w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500';

export default function Catalog({
    games,
    allCategories,
    allPlatforms,
    meta,
    filters,
}: Props) {
    const { auth } = usePage().props as {
        auth: { user: { is_admin?: boolean } | null };
    };
    const [search, setSearch] = useState(filters.search);
    const [categorySearch, setCategorySearch] = useState('');
    const [platformSearch, setPlatformSearch] = useState('');
    const skipSearchEffect = useRef(false);
    const selectedCategories = filters.categories.map(Number);
    const selectedPlatform = Number(filters.platform) || null;
    const hasActiveFilters =
        Boolean(filters.search) ||
        selectedCategories.length > 0 ||
        selectedPlatform !== null;
    const visibleCategories = allCategories.filter((category) =>
        category.name
            .toLowerCase()
            .includes(categorySearch.trim().toLowerCase()),
    );
    const visiblePlatforms = allPlatforms.filter((platform) =>
        platform.name
            .toLowerCase()
            .includes(platformSearch.trim().toLowerCase()),
    );

    const handleFilterChange = (newFilters: typeof filters) => {
        const params = {
            ...(newFilters.search ? { search: newFilters.search } : {}),
            ...(newFilters.categories.length
                ? { categories: newFilters.categories.map(Number) }
                : {}),
            ...(newFilters.platform
                ? { platform: Number(newFilters.platform) }
                : {}),
        };

        router.get('/catalog', params, {
            preserveState: true,
            replace: true,
            only: ['games', 'allCategories', 'allPlatforms', 'meta', 'filters'],
        });
    };

    useEffect(() => {
        if (skipSearchEffect.current) {
            skipSearchEffect.current = false;
            return;
        }

        const value = search.trim();
        if (value === filters.search || (value.length > 0 && value.length < 3))
            return;
        const timer = setTimeout(
            () => handleFilterChange({ ...filters, search: value }),
            value ? 400 : 0,
        );
        return () => clearTimeout(timer);
    }, [search, filters]);

    function toggleCategory(categoryId: number) {
        const categories = selectedCategories.includes(categoryId)
            ? selectedCategories.filter((id) => id !== categoryId)
            : [...selectedCategories, categoryId];

        handleFilterChange({ ...filters, categories });
    }

    function togglePlatform(platformId: number) {
        handleFilterChange({
            ...filters,
            platform: selectedPlatform === platformId ? '' : platformId,
        });
    }

    function clearFilters() {
        skipSearchEffect.current = true;
        setSearch('');
        handleFilterChange({ search: '', categories: [], platform: '' });
    }

    function clearSearch() {
        skipSearchEffect.current = true;
        setSearch('');
        handleFilterChange({ ...filters, search: '' });
    }

    function goToPage(page: number) {
        router.get(
            '/catalog',
            {
                ...(filters.search ? { search: filters.search } : {}),
                ...(selectedCategories.length
                    ? { categories: selectedCategories }
                    : {}),
                ...(selectedPlatform ? { platform: selectedPlatform } : {}),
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
            <Head title="Game Vault" />
            <Navbar>
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight">
                                Game Vault
                            </h1>
                            <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                                {meta.total}{' '}
                                {meta.total === 1 ? 'game' : 'games'}
                            </p>
                        </div>
                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={clearFilters}
                                className="text-sm font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-4 hover:text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
                            >
                                Clear all filters
                            </button>
                        )}
                    </header>

                    <section
                        aria-label="Catalog filters"
                        className="mb-8 border-y border-neutral-200 py-5 dark:border-neutral-800"
                    >
                        <div className="max-w-2xl">
                            <label
                                htmlFor="catalog-search"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Search games
                            </label>
                            <div className="flex gap-2">
                                <input
                                    id="catalog-search"
                                    type="search"
                                    value={search}
                                    onChange={(event) =>
                                        setSearch(event.target.value)
                                    }
                                    placeholder="Search by game title"
                                    className="min-w-0 flex-1 rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm outline-none placeholder:text-neutral-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 dark:border-neutral-700 dark:bg-neutral-900 dark:placeholder:text-neutral-500"
                                />
                                {search && (
                                    <button
                                        type="button"
                                        onClick={clearSearch}
                                        className="shrink-0 rounded-md px-3 text-sm font-medium text-neutral-600 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:text-neutral-300 dark:hover:bg-neutral-800"
                                    >
                                        Clear search
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="mt-6 grid gap-6 md:grid-cols-2">
                            <fieldset className="min-w-0">
                                <div className="flex items-center justify-between gap-3">
                                    <legend className="text-sm font-semibold">
                                        Categories
                                    </legend>
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs text-neutral-500 dark:text-neutral-400">
                                            {selectedCategories.length} selected
                                        </span>
                                        {selectedCategories.length > 0 && (
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleFilterChange({
                                                        ...filters,
                                                        categories: [],
                                                    })
                                                }
                                                className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-300"
                                            >
                                                Clear
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <label
                                    htmlFor="category-filter-search"
                                    className="sr-only"
                                >
                                    Find categories
                                </label>
                                <input
                                    id="category-filter-search"
                                    type="search"
                                    value={categorySearch}
                                    onChange={(event) =>
                                        setCategorySearch(event.target.value)
                                    }
                                    placeholder="Find categories"
                                    className={`${filterSearchInputClass} mt-3`}
                                />
                                <div className={filterListClass}>
                                    {visibleCategories.length > 0 ? (
                                        visibleCategories.map((category) => {
                                            const checked =
                                                selectedCategories.includes(
                                                    category.id,
                                                );

                                            return (
                                                <label
                                                    key={category.id}
                                                    className={`${filterOptionClass} cursor-pointer ${checked ? 'bg-indigo-50 text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-100' : 'text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={checked}
                                                        onChange={() =>
                                                            toggleCategory(
                                                                category.id,
                                                            )
                                                        }
                                                        className="h-4 w-4 rounded border-neutral-400 text-indigo-600 focus:ring-indigo-500 dark:border-neutral-600 dark:bg-neutral-800"
                                                    />
                                                    {category.color && (
                                                        <span
                                                            aria-hidden="true"
                                                            className="h-2.5 w-2.5 shrink-0 rounded-full"
                                                            style={{
                                                                backgroundColor:
                                                                    category.color,
                                                            }}
                                                        />
                                                    )}
                                                    <span className="truncate">
                                                        {category.name}
                                                    </span>
                                                </label>
                                            );
                                        })
                                    ) : (
                                        <p className="px-3 py-4 text-sm text-neutral-500 dark:text-neutral-400">
                                            No categories found
                                        </p>
                                    )}
                                </div>
                            </fieldset>

                            <fieldset className="min-w-0">
                                <div className="flex items-center justify-between gap-3">
                                    <legend className="text-sm font-semibold">
                                        Platform
                                    </legend>
                                    {selectedPlatform !== null && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleFilterChange({
                                                    ...filters,
                                                    platform: '',
                                                })
                                            }
                                            className="text-xs font-medium text-indigo-700 hover:underline dark:text-indigo-300"
                                        >
                                            Clear
                                        </button>
                                    )}
                                </div>
                                <label
                                    htmlFor="platform-filter-search"
                                    className="sr-only"
                                >
                                    Find platforms
                                </label>
                                <input
                                    id="platform-filter-search"
                                    type="search"
                                    value={platformSearch}
                                    onChange={(event) =>
                                        setPlatformSearch(event.target.value)
                                    }
                                    placeholder="Find platforms"
                                    className={`${filterSearchInputClass} mt-3`}
                                />
                                <div className={filterListClass}>
                                    <button
                                        type="button"
                                        aria-pressed={selectedPlatform === null}
                                        onClick={() =>
                                            handleFilterChange({
                                                ...filters,
                                                platform: '',
                                            })
                                        }
                                        className={`${filterOptionClass} ${selectedPlatform === null ? 'bg-indigo-50 text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-100' : 'text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                    >
                                        All platforms
                                    </button>
                                    {visiblePlatforms.length > 0 ? (
                                        visiblePlatforms.map((platform) => {
                                            const selected =
                                                selectedPlatform ===
                                                platform.id;

                                            return (
                                                <button
                                                    key={platform.id}
                                                    type="button"
                                                    aria-pressed={selected}
                                                    onClick={() =>
                                                        togglePlatform(
                                                            platform.id,
                                                        )
                                                    }
                                                    className={`${filterOptionClass} ${selected ? 'bg-indigo-50 text-indigo-950 dark:bg-indigo-950/50 dark:text-indigo-100' : 'text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                                >
                                                    <span className="truncate">
                                                        {platform.name}
                                                    </span>
                                                </button>
                                            );
                                        })
                                    ) : (
                                        <p className="px-3 py-4 text-sm text-neutral-500 dark:text-neutral-400">
                                            No platforms found
                                        </p>
                                    )}
                                </div>
                            </fieldset>
                        </div>
                    </section>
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
                            {meta.last_page > 1 && (
                                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                        Showing {meta.from}-{meta.to} of{' '}
                                        {meta.total} games
                                    </p>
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
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="rounded-xl border border-dashed border-neutral-300 py-24 text-center text-neutral-500 dark:border-neutral-700">
                            {hasActiveFilters
                                ? 'No games match these filters'
                                : 'No games yet'}
                        </div>
                    )}
                </main>
            </Navbar>
        </>
    );
}
