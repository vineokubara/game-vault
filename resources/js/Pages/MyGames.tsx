import { Head } from '@inertiajs/react';
import { Navbar } from '@/Components/Navbar';
import { RatingModal, RatingsState } from '@/Components/RatingModal';
import { LibraryCard } from '@/Components/LibraryCard';
import { useState } from 'react';

type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    finished: boolean;
};

export default function MyGames({ games }: { games: Game[] }) {
    const [selectedGame, setSelectedGame] = useState<Game | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // Function to handle the API request
    const handleSubmitRating = async (
        gameId: number,
        ratings: RatingsState,
    ) => {
        setIsSubmitting(true);
        setError(null);

        try {
            const response = await fetch(`/my-games/${gameId}/rate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    game_id: gameId,
                    ...ratings,
                }),
            });

            if (!response.ok) {
                throw new Error(
                    `Failed to submit rating: ${response.statusText}`,
                );
            }

            const data = await response.json();
            console.log('Rating saved successfully:', data);

            // Optionally update your local games state here if needed
            // setGames((prevGames) => prevGames.map(g => g.id === gameId ? { ...g, ...updatedData } : g));

            // Close the modal upon success
            setSelectedGame(null);
        } catch (err) {
            console.error('Error submitting rating:', err);
            setError('Failed to submit rating. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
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
