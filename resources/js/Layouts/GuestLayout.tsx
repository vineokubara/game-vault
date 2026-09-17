import { GameCatalogLayout } from '@/Components/GameCatalogLayout';
import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <GameCatalogLayout>
            <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-10 sm:px-6">
                <div className="w-full max-w-sm">
                    <div className="mb-8 text-center">
                        <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-xl text-white">
                            +
                        </div>
                        <h1 className="text-xl font-semibold">GameCatalog</h1>
                        <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
                            Your collection, organized.
                        </p>
                    </div>
                    <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8 dark:border-neutral-800 dark:bg-neutral-900">
                        {children}
                    </div>
                </div>
            </div>
        </GameCatalogLayout>
    );
}
