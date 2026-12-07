import { Link } from '@inertiajs/react';
import { useLibraryActions } from '@/Components/useLibraryActions';
import { FinishButton } from '@/Components/FinishButton';
import { LibraryButton } from '@/Components/LibraryButton';
import { RateButton } from '@/Components/RateButton';
import type { LibraryGame } from '@/types/game';

/** Render a library game with its saved rating and available actions. */
export function LibraryCard({
    game,
    onOpenRatingModal,
}: {
    game: LibraryGame;
    onOpenRatingModal: (game: LibraryGame) => void;
}) {
    const { toggleLibrary, markFinished } = useLibraryActions(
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
                <div className="mt-3 flex flex-nowrap items-center gap-2">
                    <FinishButton
                        gameName={game.name}
                        finished={game.finished}
                        onFinish={markFinished}
                        className="min-w-0 flex-1"
                    />

                    <RateButton
                        gameName={game.name}
                        rated={game.ratings !== null}
                        onOpenRatingModal={() => onOpenRatingModal(game)}
                        className="min-w-0 flex-1"
                    />
                </div>
            </div>
        </article>
    );
}
