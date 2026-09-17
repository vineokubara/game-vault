import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
};

type CatalogProps = {
    games: Game[];
};

const gamesPerPage = 18;

/**
 * Renders a game's supplied thumbnail or an accessible text-based cover fallback.
 */
function GameCover({ game }: { game: Game }) {
    if (game.thumbnail) {
        return (
            <img
                src={game.thumbnail}
                alt={`${game.name} cover`}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
        );
    }

    return (
        <div className="flex h-full w-full items-end bg-[linear-gradient(145deg,#1f2937_0%,#334155_52%,#0f172a_100%)] p-5">
            <span className="max-w-[85%] text-2xl font-semibold tracking-tight text-white">
                {game.name}
            </span>
        </div>
    );
}

function GameCard({ game }: { game: Game }) {
    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            <div className="relative aspect-[3/4] overflow-hidden">
                <GameCover game={game} />
            </div>
            <h2 className="line-clamp-2 min-h-16 p-3 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {game.name}
            </h2>
        </article>
    );
}

/**
 * Renders the alphabetically ordered game catalog.
 */
export default function Catalog({ games }: CatalogProps) {
    const [search, setSearch] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const normalizedSearch = search.trim().toLowerCase();
    const filteredGames = normalizedSearch
        ? games.filter((game) => game.name.toLowerCase().includes(normalizedSearch))
        : games;
    const lastPage = Math.max(1, Math.ceil(filteredGames.length / gamesPerPage));
    const page = Math.min(currentPage, lastPage);
    const visibleGames = filteredGames.slice(
        (page - 1) * gamesPerPage,
        page * gamesPerPage,
    );
    const firstResult = filteredGames.length === 0 ? 0 : (page - 1) * gamesPerPage + 1;
    const lastResult = Math.min(page * gamesPerPage, filteredGames.length);

    function updateSearch(value: string) {
        setSearch(value);
        setCurrentPage(1);
    }

    return (
        <>
            <Head title="Game Catalog" />

            <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950">
                <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/80 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/80">
                    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
                        <Link href="/catalog" className="flex items-center gap-2 font-bold text-neutral-900 dark:text-neutral-100">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-lg text-white">+</span>
                            <span>GameCatalog</span>
                        </Link>
                        <nav className="flex items-center gap-1">
                            <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100">
                                Log in
                            </Link>
                            <Link href="/register" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700">
                                Register
                            </Link>
                        </nav>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <section>
                        <div className="mb-6">
                            <h1 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                                Game Catalog
                            </h1>
                        </div>

                        <div className="mb-6">
                            <label htmlFor="game-search" className="sr-only">Search games</label>
                            <div className="relative">
                                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true">⌕</span>
                                <input
                                    id="game-search"
                                    type="search"
                                    placeholder="Search games..."
                                    value={search}
                                    onChange={(event) => updateSearch(event.target.value)}
                                    className="w-full rounded-lg border border-neutral-200 bg-white py-2.5 pl-9 pr-9 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
                                />
                                {search && (
                                    <button type="button" onClick={() => updateSearch('')} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200">
                                        ×
                                    </button>
                                )}
                            </div>
                        </div>

                        {visibleGames.length > 0 ? (
                            <>
                                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                                    {visibleGames.map((game) => <GameCard key={game.id} game={game} />)}
                                </div>
                                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                                    <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                        Showing {firstResult}-{lastResult} of {filteredGames.length} {filteredGames.length === 1 ? 'game' : 'games'}
                                    </p>
                                    {lastPage > 1 && (
                                        <div className="flex items-center gap-1">
                                            <button type="button" onClick={() => setCurrentPage((value) => Math.max(1, value - 1))} disabled={page === 1} className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40 dark:text-neutral-300 dark:hover:bg-neutral-800">
                                                Prev
                                            </button>
                                            {Array.from({ length: lastPage }, (_, index) => index + 1).map((pageNumber) => (
                                                <button key={pageNumber} type="button" onClick={() => setCurrentPage(pageNumber)} className={`min-w-8 rounded-md px-2 py-1.5 text-sm font-medium transition-colors ${pageNumber === page ? 'bg-indigo-600 text-white' : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}>
                                                    {pageNumber}
                                                </button>
                                            ))}
                                            <button type="button" onClick={() => setCurrentPage((value) => Math.min(lastPage, value + 1))} disabled={page === lastPage} className="rounded-md px-3 py-1.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-40 dark:text-neutral-300 dark:hover:bg-neutral-800">
                                                Next
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </>
                    ) : (
                        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-neutral-300 py-24 text-center dark:border-neutral-700">
                            <p className="text-lg font-medium text-neutral-500 dark:text-neutral-400">
                                {search ? `No games found for "${search}"` : 'No games yet'}
                            </p>
                            <p className="mt-1 text-sm text-neutral-400 dark:text-neutral-500">
                                {search ? 'Try a different search term.' : 'Games added to the catalog will appear here.'}
                            </p>
                        </div>
                    )}
                    </section>
                </main>
            </div>
        </>
    );
}