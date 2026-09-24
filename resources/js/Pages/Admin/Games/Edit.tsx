import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent, useEffect, useState } from 'react';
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
    platform_ids: number[];
} | null;

type Category = { id: number; name: string; color: string | null };

type Props = {
    game: Game;
    allCategories: Category[];
    allDevelopers: string[];
    allPlatforms: { id: number; name: string }[];
};

const allowedThumbnailExtensions = ['jpg', 'jpeg', 'png', 'webp'];

export default function AdminGameEdit({
    game,
    allCategories,
    allPlatforms,
}: Props) {
    const form = useForm({
        name: game?.name ?? '',
        description: game?.description ?? '',
        release_date: game?.release_date ?? '',
        developer: game?.developer ?? '',
        category_ids: game?.category_ids ?? ([] as number[]),
        platform_ids: game?.platform_ids ?? ([] as number[]),
        thumbnail: null as File | null,
    });
    const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
        null,
    );
    const [thumbnailError, setThumbnailError] = useState<string | null>(null);

    useEffect(() => {
        if (!form.data.thumbnail) {
            setThumbnailPreview(null);
            return;
        }

        const previewUrl = URL.createObjectURL(form.data.thumbnail);
        setThumbnailPreview(previewUrl);

        return () => URL.revokeObjectURL(previewUrl);
    }, [form.data.thumbnail]);

    function submit(event: FormEvent) {
        event.preventDefault();
        const url = game ? `/admin/games/${game.id}` : '/admin/games';
        form.transform((data) => ({
            ...data,
            ...(game ? { _method: 'patch' } : {}),
        }));
        form.post(url, { forceFormData: true });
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
                                required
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
                                required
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
                                required
                            />
                        </label>
                        <div className="grid gap-2 text-sm font-medium">
                            Cover image
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                                <div className="flex aspect-[3/4] w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-neutral-100 dark:bg-neutral-950">
                                    {thumbnailPreview ? (
                                        <img
                                            src={thumbnailPreview}
                                            alt="Selected cover preview"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : game?.thumbnail ? (
                                        <img
                                            src={game.thumbnail}
                                            alt={`${game.name} cover`}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="px-3 text-center text-xs text-neutral-500">
                                            No cover selected
                                        </span>
                                    )}
                                </div>
                                <div className="grid gap-2">
                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.webp"
                                        required={!game}
                                        onChange={(event) => {
                                            const file =
                                                event.target.files?.[0] ?? null;
                                            const extension = file?.name
                                                .split('.')
                                                .pop()
                                                ?.toLowerCase();

                                            if (
                                                file &&
                                                (!extension ||
                                                    !allowedThumbnailExtensions.includes(
                                                        extension,
                                                    ))
                                            ) {
                                                event.target.value = '';
                                                form.setData('thumbnail', null);
                                                setThumbnailError(
                                                    'Choose a JPG, JPEG, PNG, or WebP image.',
                                                );
                                                return;
                                            }

                                            setThumbnailError(null);
                                            form.setData('thumbnail', file);
                                        }}
                                        className="block w-full text-sm text-neutral-600 file:mr-4 file:rounded-md file:border-0 file:bg-indigo-600 file:px-3 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-indigo-700 dark:text-neutral-300"
                                    />
                                    {thumbnailError && (
                                        <p className="text-xs font-normal text-red-500">
                                            {thumbnailError}
                                        </p>
                                    )}
                                    <p className="text-xs font-normal text-neutral-500">
                                        JPG, PNG, or WebP up to 2 MB.
                                    </p>
                                </div>
                            </div>
                        </div>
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
                        <div className="grid gap-1.5 text-sm font-medium">
                            <span className="flex flex-wrap gap-2 font-normal">
                                {allPlatforms.map((platform) => (
                                    <button
                                        key={platform.id}
                                        type="button"
                                        onClick={() =>
                                            form.setData(
                                                'platform_ids',
                                                form.data.platform_ids.includes(
                                                    platform.id,
                                                )
                                                    ? form.data.platform_ids.filter(
                                                          (id) =>
                                                              id !==
                                                              platform.id,
                                                      )
                                                    : [
                                                          ...form.data
                                                              .platform_ids,
                                                          platform.id,
                                                      ],
                                            )
                                        }
                                        className={`rounded-full px-3 py-1 text-xs ${form.data.platform_ids.includes(platform.id) ? 'font-bold' : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'}`}
                                    >
                                        {platform.name}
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
