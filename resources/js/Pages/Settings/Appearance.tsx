import { Head } from '@inertiajs/react';
import { GameCatalogLayout } from '@/Components/GameCatalogLayout';

export default function Appearance() {
    return (
        <>
            <Head title="Appearance settings" />
            <GameCatalogLayout>
                <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                        Settings
                    </p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight">
                        Appearance
                    </h1>
                    <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                        <h2 className="font-semibold">Theme</h2>
                        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                            The application follows your system color
                            preference.
                        </p>
                        <div className="mt-5 inline-flex rounded-lg bg-neutral-100 p-1 dark:bg-neutral-800">
                            <span className="rounded-md bg-white px-4 py-2 text-sm font-medium shadow-sm dark:bg-neutral-700">
                                System
                            </span>
                            <span className="px-4 py-2 text-sm text-neutral-500">
                                Light
                            </span>
                            <span className="px-4 py-2 text-sm text-neutral-500">
                                Dark
                            </span>
                        </div>
                    </div>
                </main>
            </GameCatalogLayout>
        </>
    );
}
