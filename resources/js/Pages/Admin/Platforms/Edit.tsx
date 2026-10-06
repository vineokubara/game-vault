import { Head, Link, useForm } from '@inertiajs/react';
import { FormEvent } from 'react';

import { Navbar } from '@/Components/Navbar';
import type { AdminPlatformEditPageProps } from '@/types/admin';

export default function AdminPlatformEdit({
    platform,
}: AdminPlatformEditPageProps) {
    const form = useForm({
        name: platform?.name ?? '',
    });

    function submit(event: FormEvent) {
        event.preventDefault();
        platform
            ? form.put(`/admin/platforms/${platform.id}`)
            : form.post('/admin/platforms');
    }

    return (
        <>
            <Head
                title={platform ? `Edit - ${platform.name}` : 'Add platform'}
            />
            <Navbar>
                <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
                    <h1 className="mb-8 mt-4 text-3xl font-bold tracking-tight">
                        {platform ? 'Edit platform' : 'Add platform'}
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
                            {form.errors.name && (
                                <span className="text-xs font-normal text-red-500">
                                    {form.errors.name}
                                </span>
                            )}
                        </label>
                        <div className="flex flex-wrap justify-end gap-3">
                            <button
                                type="submit"
                                disabled={form.processing}
                                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                            >
                                Save platform
                            </button>
                            <Link
                                href="/admin/platforms"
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
