import { Head, Link, usePage } from '@inertiajs/react';
import {
    GameCatalogLayout,
    useLibraryActions,
} from '@/Components/GameCatalogLayout';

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
    };
    inLibrary: boolean;
    finished: boolean;
};

export default function GameShow({ game, inLibrary, finished }: Props) {
    const { auth } = usePage().props as {
        auth: { user: object | null };
    };
    const { toggleLibrary, toggleFinished } = useLibraryActions(
        game.id,
        inLibrary,
        finished,
    );
    return (
        <>
            <Head title={game.name} />
            <GameCatalogLayout>
                <main className="mx-auto max-w-7xl space-y-10 px-4 py-10 sm:px-6">
                    <Link
                        href="/catalog"
                        className="text-sm text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
                    >
                        Back to catalog
                    </Link>
                    <section className="flex flex-col gap-8 md:flex-row md:items-start">
                        <div className="shrink-0 md:w-56 lg:w-64">
                            <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-xl ring-1 ring-neutral-200 dark:ring-neutral-800">
                                {game.thumbnail ? (
                                    <img
                                        src={game.thumbnail}
                                        alt={`${game.name} cover`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-900 via-slate-800 to-neutral-950 p-6 text-center text-2xl font-semibold text-white">
                                        {game.name}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="flex flex-1 flex-col gap-5">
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
                            {game.release_date && (
                                <p className="text-sm text-neutral-600 dark:text-neutral-400">
                                    Released {game.release_date}
                                </p>
                            )}
                            {game.categories.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {game.categories.map((category) => (
                                        <span
                                            key={category.id}
                                            className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300"
                                            style={
                                                category.color
                                                    ? {
                                                          backgroundColor:
                                                              category.color,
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
                                    <button
                                        type="button"
                                        onClick={toggleLibrary}
                                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                                    >
                                        {inLibrary
                                            ? 'Remove from library'
                                            : 'Add to library'}
                                    </button>
                                    {inLibrary && (
                                        <button
                                            type="button"
                                            onClick={toggleFinished}
                                            className="rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium dark:border-neutral-700"
                                        >
                                            {finished
                                                ? 'Mark unfinished'
                                                : 'Mark finished'}
                                        </button>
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
            </GameCatalogLayout>
        </>
    );
}
