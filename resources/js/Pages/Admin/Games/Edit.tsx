import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';
import { getContrastTextColor } from '@/Components/getContrastTextColor';
import { Navbar } from '@/Components/Navbar';

type Game = {
    id: number;
    name: string;
    description: string | null;
    release_date: string | null;
    thumbnail: string | null;
    developer: string | null;
    category_ids: number[];
} | null;
type Category = { id: number; name: string; color: string | null };
type Props = { game: Game; allCategories: Category[]; allDevelopers: string[] };

export default function AdminGameEdit({ game, allCategories }: Props) {
    const form = useForm({
        name: game?.name ?? '',
        description: game?.description ?? '',
        release_date: game?.release_date ?? '',
        developer: game?.developer ?? '',
        category_ids: game?.category_ids ?? ([] as number[]),
    });
    function submit(event: FormEvent) {
        event.preventDefault();
        const url = game ? `/admin/games/${game.id}` : '/admin/games';
        game ? form.patch(url) : form.post(url);
    }
    return (
        <>
            <Head title={game ? `Edit - ${game.name}` : 'Add game'} />
            <Navbar>
                <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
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
                        <div className="grid gap-1.5 text-sm font-medium">
                            <span className="flex flex-wrap gap-2 font-normal">
                                {allCategories.map((category) => (
                                    <button
                                        key={category.id}
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'category_ids',
                                                form.data.category_ids.includes(
                                                    category.id,
                                                )
                                                    ? form.data.category_ids.filter(
                                                          (id) =>
                                                              id !==
                                                              category.id,
                                                      )
                                                    : [
                                                          ...form.data
                                                              .category_ids,
                                                          category.id,
                                                      ],
                                            )
                                        }
                                        style={
                                            form.data.category_ids.includes(
                                                category.id,
                                            ) && category.color
                                                ? {
                                                      backgroundColor:
                                                          category.color,
                                                      color: getContrastTextColor(
                                                          category.color,
                                                      ),
                                                  }
                                                : undefined
                                        }
                                        className={`rounded-full px-3 py-1 text-xs ${form.data.category_ids.includes(category.id) ? 'font-bold' : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}`}
                                    >
                                        {category.name}
                                    </button>
                                ))}
                            </span>
                        </div>
                        <div className="flex items-center justify-end gap-3">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                            >
                                Save game
                            </button>
                            <Link
                                href="/admin/games"
                                className="rounded-md border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </main>
            </Navbar>
        </>
    );
}
