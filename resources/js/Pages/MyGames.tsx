import { Head, Link } from '@inertiajs/react';

import { FinishButton } from '@/Components/FinishButton';
import { LibraryButton } from '@/Components/LibraryButton';
import { Navbar } from '@/Components/Navbar';
import { useLibraryActions } from '@/Components/useLibraryActions';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    finished: boolean;
};

function LibraryCard({ game }: { game: Game }) {
    const { toggleLibrary, toggleFinished } = useLibraryActions(
        game.id,
        true,
        game.finished,
    );

    return (
        <article className="group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            <div className="relative">
                <Link href={`/games/${game.id}`}>
                    <div className="aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                        {game.thumbnail ? (
                            <img
                                src={game.thumbnail}
                                alt={`${game.name} cover`}
                                className="h-full w-full object-cover transition-transform group-hover:scale-105"
                            />
                        ) : (
                            <div className="flex h-full items-end bg-gradient-to-br from-indigo-900 via-slate-800 to-neutral-950 p-4 text-lg font-semibold text-white">
                                {game.name}
                            </div>
                        )}
                    </div>
                </Link>
                <LibraryButton
                    gameName={game.name}
                    inLibrary
                    onToggle={toggleLibrary}
                    className="absolute right-3 top-3 z-10 h-9 w-9"
                />
            </div>
            <div className="p-3">
                <h2 className="line-clamp-2 text-sm font-semibold">
                    {game.name}
                </h2>
                <div className="mt-3 flex gap-2">
                    <FinishButton
                        finished={game.finished}
                        onToggle={toggleFinished}
                    />
                </div>
            </div>
        </article>
    );
}

export default function MyGames({ games }: { games: Game[] }) {
    return (
        <>
            <Head title="My Games" />
            <Navbar>
                <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
                    <div className="mb-6">
                        <h1 className="text-3xl font-bold tracking-tight">
                            My Games
                        </h1>
                        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                            Games you have added to your library.
                        </p>
                    </div>
                    {games.length > 0 ? (
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                            {games.map((game) => (
                                <LibraryCard key={game.id} game={game} />
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-neutral-300 py-24 text-center text-neutral-500 dark:border-neutral-700">
                            Your library is empty
                        </div>
                    )}
                </main>
            </Navbar>
        </>
    );
}
