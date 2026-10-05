import { Head, router } from '@inertiajs/react';
import { Navbar } from '@/Components/Navbar';
import { RatingModal } from '@/Components/RatingModal';
import { LibraryCard } from '@/Components/LibraryCard';
import { useState } from 'react';
import type { GameRating, LibraryGame, MyGamesPageProps } from '@/types/game';

/** Render the user's library and let them create or update game ratings. */
export default function MyGames({ games }: MyGamesPageProps) {
    const [selectedGame, setSelectedGame] = useState<LibraryGame | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmitRating = async (gameId: number, ratings: GameRating) => {
        setIsSubmitting(true);
        setError(null);

        await new Promise<void>((resolve, reject) => {
            router.post(
                `/my-games/${gameId}/rate`,
                {
                    overall: ratings.overall,
                    gameplay: ratings.gameplay,
                    visuals: ratings.visuals,
                    audio: ratings.audio,
                    narrative: ratings.narrative,
                },
                {
                    preserveScroll: true,
                    onSuccess: () => {
                        setError(null);
                        resolve();
                    },
                    onError: () => {
                        setError(
                            'Failed to save your rating. Please try again.',
                        );
                        reject(new Error('Rating submission failed.'));
                    },
                    onFinish: () => setIsSubmitting(false),
                },
            );
        });
    };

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
                                <LibraryCard
                                    key={game.id}
                                    game={game}
                                    onOpenRatingModal={(game) =>
                                        setSelectedGame(game)
                                    }
                                />
                            ))}
                            <RatingModal
                                game={selectedGame}
                                onClose={() => setSelectedGame(null)}
                                error={error}
                                onSubmitRating={handleSubmitRating}
                                isSubmitting={isSubmitting}
                            />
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
