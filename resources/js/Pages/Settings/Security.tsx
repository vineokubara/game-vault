import { Head, Link } from '@inertiajs/react';
import { GameCatalogLayout } from '@/Components/GameCatalogLayout';

export default function Security() {
    return (
        <>
            <Head title="Security settings" />
            <GameCatalogLayout>
                <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
                    <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                        Settings
                    </p>
                    <h1 className="mt-1 text-3xl font-bold tracking-tight">
                        Security
                    </h1>
                    <div className="mt-8 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                        <h2 className="font-semibold">Password</h2>
                        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                            Keep your account secure with a strong password.
                        </p>
                        <Link
                            href="/profile"
                            className="mt-5 inline-flex rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
                        >
                            Manage password
                        </Link>
                    </div>
                </main>
            </GameCatalogLayout>
        </>
    );
}
