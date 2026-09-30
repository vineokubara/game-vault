import { Link } from '@inertiajs/react';
import { useLibraryActions } from '@/Components/useLibraryActions';
import { FinishButton } from '@/Components/FinishButton';
import { LibraryButton } from '@/Components/LibraryButton';
import { RateButton } from '@/Components/RateButton';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    finished: boolean;
};

export function LibraryCard({
    game,
    onOpenRatingModal,
}: {
    game: Game;
    onOpenRatingModal: (game: Game) => void;
}) {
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
                <div className="mt-3 flex gap-12">
                    <FinishButton
                        finished={game.finished}
                        onToggle={toggleFinished}
                    />

                    <RateButton
                        onOpenRatingModal={() => onOpenRatingModal(game)}
                    />
                </div>
            </div>
        </article>
    );
}
