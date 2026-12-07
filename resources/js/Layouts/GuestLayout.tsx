import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';

/** Render the guest authentication shell without the authenticated navbar. */
export default function Guest({ children }: PropsWithChildren) {
    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
            <div className="flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
                <div className="w-full max-w-sm">
                    <div className="mb-8 text-center">
                        <Link
                            href="/"
                            className="inline-flex flex-col items-center rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white">
                                +
                            </span>
                            <h1 className="text-xl font-semibold">
                                Game Vault
                            </h1>
                        </Link>
                    </div>
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
