import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

import { Navbar } from '@/Components/Navbar';

type Category = { id: number; name: string; color: string | null } | null;
type Props = { category: Category };

export default function AdminCategoryEdit({ category }: Props) {
    const form = useForm({
        name: category?.name ?? '',
        color: category?.color ?? '#6366f1',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        category
            ? form.put(`/admin/categories/${category.id}`)
            : form.post('/admin/categories');
    }

    return (
        <>
            <Head
                title={category ? `Edit - ${category.name}` : 'Add category'}
            />
            <Navbar>
                <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
                    <h1 className="mb-8 mt-4 text-3xl font-bold tracking-tight">
                        {category ? 'Edit category' : 'Add category'}
                    </h1>
                    <form
                        onSubmit={submit}
                        className="space-y-5 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900"
                    >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                            <label className="grid flex-1 gap-1.5 text-xs font-medium">
                                Name
                                <input
                                    value={form.data.name}
                                    onChange={(event) =>
                                        form.setData('name', event.target.value)
                                    }
                                    className="rounded-lg border border-neutral-200 px-3 py-2 text-sm font-normal dark:border-neutral-700 dark:bg-neutral-950"
                                    required
                                />
                            </label>
                            <label className="grid gap-1.5 text-xs font-medium">
                                Color
                                <span className="flex items-center gap-3">
                                    <input
                                        type="color"
                                        value={form.data.color}
                                        onChange={(event) =>
                                            form.setData(
                                                'color',
                                                event.target.value,
                                            )
                                        }
                                        className="h-10 w-14 rounded border border-neutral-200 p-1 dark:border-neutral-700"
                                    />
                                    <input
                                        value={form.data.color}
                                        onChange={(event) =>
                                            form.setData(
                                                'color',
                                                event.target.value,
                                            )
                                        }
                                        pattern="^#[0-9A-Fa-f]{6}$"
                                        className="rounded-lg border border-neutral-200 px-3 py-2 font-normal dark:border-neutral-700 dark:bg-neutral-950"
                                        placeholder="#6366f1"
                                    />
                                </span>
                            </label>
                        </div>
                        <div className="flex justify-end gap-3">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                            >
                                Save category
                            </button>
                            <Link
                                href="/admin/categories"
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
