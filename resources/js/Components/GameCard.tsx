import { Link } from '@inertiajs/react';

import { LibraryButton } from '@/Components/LibraryButton';
import { useLibraryActions } from '@/Components/useLibraryActions';

export type GameCardData = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    developer: { id: number; name: string } | null;
    in_library: boolean;
    finished: boolean;
};

type GameCardProps = {
    game: GameCardData;
    canAdd: boolean;
};

export function GameCard({ game, canAdd }: GameCardProps) {
    const { toggleLibrary } = useLibraryActions(
        game.id,
        game.in_library,
        game.finished,
    );

    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
            <div className="relative">
                <Link href={`/games/${game.id}`} className="block">
                    <div className="aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                        {game.thumbnail ? (
                            <img
                                src={game.thumbnail}
                                alt={`${game.name} cover`}
                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                        ) : (
                            <div className="h-full w-full bg-gradient-to-br from-indigo-900 via-slate-800 to-neutral-950" />
                        )}
                    </div>
                </Link>
                {canAdd && (
                    <LibraryButton
                        gameName={game.name}
                        inLibrary={game.in_library}
                        onToggle={toggleLibrary}
                        className="absolute right-3 top-3 z-10 h-9 w-9"
                    />
                )}
            </div>

            <div className="flex flex-1 flex-col gap-2 p-3">
                <h2 className="line-clamp-2 text-sm font-semibold">
                    <Link
                        href={`/games/${game.id}`}
                        className="hover:text-indigo-600 dark:hover:text-indigo-400"
                    >
                        {game.name}
                    </Link>
                </h2>
            </div>
        </article>
    );
}
