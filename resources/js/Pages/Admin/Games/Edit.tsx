import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { GameCatalogLayout } from '@/Components/GameCatalogLayout';

type Game = {
    id: number;
    name: string;
    description: string | null;
    release_date: string | null;
    thumbnail: string | null;
    developer: string | null;
    categories: string[];
} | null;
type Props = { game: Game; allCategories: string[]; allDevelopers: string[] };

export default function AdminGameEdit({ game, allCategories }: Props) {
    const form = useForm({
        name: game?.name ?? '',
        description: game?.description ?? '',
        release_date: game?.release_date ?? '',
        developer: game?.developer ?? '',
        categories: game?.categories ?? ([] as string[]),
    });
    function submit(event: FormEvent) {
        event.preventDefault();
        const url = game ? `/admin/games/${game.id}` : '/admin/games';
        game ? form.patch(url) : form.post(url);
    }
    return (
        <>
            <Head title={game ? `Edit - ${game.name}` : 'Add game'} />
            <GameCatalogLayout>
                <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
                    <Link
                        href="/admin/games"
                        className="text-sm text-neutral-500"
                    >
                        Back to games
                    </Link>
                    <h1 className="mb-8 mt-4 text-3xl font-bold tracking-tight">
                        {game ? 'Edit game' : 'Add game'}
                    </h1>
                    <form
                        onSubmit={submit}
                        className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
                    >
                        <label className="grid gap-1.5 text-sm font-medium">
                            Name
                            <input
                                value={form.data.name}
                                onChange={(event) =>
                                    form.setData('name', event.target.value)
                                }
                                className="rounded-lg border border-neutral-200 px-3 py-2 font-normal dark:border-neutral-700 dark:bg-neutral-950"
                                required
                            />
                        </label>
                        <label className="grid gap-1.5 text-sm font-medium">
                            Developer
                            <input
                                value={form.data.developer}
                                onChange={(event) =>
                                    form.setData(
                                        'developer',
                                        event.target.value,
                                    )
                                }
                                className="rounded-lg border border-neutral-200 px-3 py-2 font-normal dark:border-neutral-700 dark:bg-neutral-950"
                            />
                        </label>
                        <label className="grid gap-1.5 text-sm font-medium">
                            Release date
                            <input
                                type="date"
                                value={form.data.release_date}
                                onChange={(event) =>
                                    form.setData(
                                        'release_date',
                                        event.target.value,
                                    )
                                }
                                className="rounded-lg border border-neutral-200 px-3 py-2 font-normal dark:border-neutral-700 dark:bg-neutral-950"
                            />
                        </label>
                        <label className="grid gap-1.5 text-sm font-medium">
                            Description
                            <textarea
                                value={form.data.description}
                                onChange={(event) =>
                                    form.setData(
                                        'description',
                                        event.target.value,
                                    )
                                }
                                className="min-h-28 rounded-lg border border-neutral-200 px-3 py-2 font-normal dark:border-neutral-700 dark:bg-neutral-950"
                            />
                        </label>
                        <label className="grid gap-1.5 text-sm font-medium">
                            Categories
                            <span className="flex flex-wrap gap-2 font-normal">
                                {allCategories.map((category) => (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'categories',
                                                form.data.categories.includes(
                                                    category,
                                                )
                                                    ? form.data.categories.filter(
                                                          (value) =>
                                                              value !==
                                                              category,
                                                      )
                                                    : [
                                                          ...form.data
                                                              .categories,
                                                          category,
                                                      ],
                                            )
                                        }
                                        className={`rounded-full px-3 py-1 text-xs ${form.data.categories.includes(category) ? 'bg-indigo-600 text-white' : 'bg-neutral-100 dark:bg-neutral-800'}`}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </span>
                        </label>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            Save game
                        </button>
                    </form>
                </main>
            </GameCatalogLayout>
        </>
    );
}
