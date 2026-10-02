import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

import { FinishButton } from '@/Components/FinishButton';
import { getContrastTextColor } from '@/Components/getContrastTextColor';
import { LibraryButton } from '@/Components/LibraryButton';
import { Navbar } from '@/Components/Navbar';
import { RateButton } from '@/Components/RateButton';
import {
    RatingModal,
    type Game as RatingGame,
    type RatingsState,
} from '@/Components/RatingModal';
import { useLibraryActions } from '@/Components/useLibraryActions';

type Props = {
    game: {
        id: number;
        name: string;
        thumbnail: string | null;
        description: string | null;
        release_date: string | null;
        developer: { id: number; name: string } | null;
        categories: { id: number; name: string; color: string | null }[];
        media: { id: number; url: string; type: string }[];
        ratings: RatingsState | null;
    };
    inLibrary: boolean;
    finished: boolean;
};

/** Render game details with library completion and rating actions. */
export default function GameShow({ game, inLibrary, finished }: Props) {
    const { auth } = usePage().props as {
        auth: { user: { is_admin?: boolean } | null };
    };
    const formattedReleaseDate = game.release_date
        ?.split('-')
        .reverse()
        .join('/');
    const { toggleLibrary, markFinished } = useLibraryActions(
        game.id,
        inLibrary,
        finished,
    );

    const [isRatingOpen, setIsRatingOpen] = useState(false);
    const [isSubmittingRating, setIsSubmittingRating] = useState(false);
    const [ratingError, setRatingError] = useState<string | null>(null);
    const ratingGame: RatingGame = {
        id: game.id,
        name: game.name,
        thumbnail: game.thumbnail,
        release_date: game.release_date,
        finished,
        ratings: game.ratings,
    };

    function submitRating(
        gameId: number,
        ratings: RatingsState,
    ): Promise<void> {
        setIsSubmittingRating(true);
        setRatingError(null);

        return new Promise((resolve, reject) => {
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
                        setRatingError(null);
                        resolve();
                    },
                    onError: () => {
                        setRatingError(
                            'Failed to save your rating. Please try again.',
                        );
                        reject(new Error('Rating submission failed.'));
                    },
                    onFinish: () => setIsSubmittingRating(false),
                },
            );
        });
    }

    return (
        <>
            <Head title={game.name} />
            <Navbar>
                <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
                    <Link
                        href="/catalog"
                        className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                        Back to catalog
                    </Link>
                    <section className="relative flex flex-col gap-8 md:flex-row md:items-start">
                        {!auth.user?.is_admin && (
                            <LibraryButton
                                gameName={game.name}
                                inLibrary={inLibrary}
                                onToggle={toggleLibrary}
                                className="absolute right-0 top-0 z-10 h-10 w-10"
                            />
                        )}
                        <div className="shrink-0 md:w-56 lg:w-64">
                            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl ring-1 ring-neutral-200 dark:ring-neutral-800">
                                {game.thumbnail ? (
                                    <img
                                        src={game.thumbnail}
                                        alt={`${game.name} cover`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="h-full w-full bg-gradient-to-br from-indigo-900 via-slate-800 to-neutral-950" />
                                )}
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col gap-5 pr-12 md:pr-0">
                            <div>
                                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                                    {game.name}
                                </h1>
                                {game.developer && (
                                    <p className="mt-1.5 text-base text-neutral-500 dark:text-neutral-400">
                                        {game.developer.name}
                                    </p>
                                )}
                            </div>
                            {formattedReleaseDate && (
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    Released {formattedReleaseDate}
                                </p>
                            )}
                            {game.categories.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {game.categories.map((category) => (
                                        <span
                                            key={category.id}
                                            className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                                            style={
                                                category.color
                                                    ? {
                                                          backgroundColor:
                                                              category.color,
                                                          color: getContrastTextColor(
                                                              category.color,
                                                          ),
                                                      }
                                                    : undefined
                                            }
                                        >
                                            {category.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                            {game.description && (
                                <p className="max-w-2xl text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                                    {game.description}
                                </p>
                            )}
                            {auth.user && (
                                <div className="flex flex-wrap gap-3 border-t border-neutral-200 pt-5 dark:border-neutral-800">
                                    {inLibrary && (
                                        <>
                                            <FinishButton
                                                gameName={game.name}
                                                finished={finished}
                                                onFinish={markFinished}
                                            />
                                            {!auth.user?.is_admin && (
                                                <RateButton
                                                    gameName={game.name}
                                                    rated={
                                                        game.ratings !== null
                                                    }
                                                    onOpenRatingModal={() =>
                                                        setIsRatingOpen(true)
                                                    }
                                                />
                                            )}
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </section>
                    {game.media.length > 0 && (
                        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {game.media.map((media) =>
                                media.type === 'video' ? (
                                    <video
                                        key={media.id}
                                        src={media.url}
                                        controls
                                        className="aspect-video w-full rounded-xl bg-neutral-900"
                                    />
                                ) : (
                                    <img
                                        key={media.id}
                                        src={media.url}
                                        alt=""
                                        className="aspect-video w-full rounded-xl object-cover"
                                    />
                                ),
                            )}
                        </section>
                    )}
                </main>
                <RatingModal
                    game={isRatingOpen ? ratingGame : null}
                    onClose={() => setIsRatingOpen(false)}
                    error={ratingError}
                    onSubmitRating={submitRating}
                    isSubmitting={isSubmittingRating}
                />
            </Navbar>
        </>
    );
}
