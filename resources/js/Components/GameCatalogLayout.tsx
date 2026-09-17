import { Link, router, usePage } from '@inertiajs/react';
import type { PropsWithChildren, ReactNode } from 'react';

type Props = PropsWithChildren<{ header?: ReactNode }>;

type AuthProps = {
    auth: { user: { name: string; email: string; is_admin?: boolean } | null };
};

export function GameCatalogLayout({ children, header }: Props) {
    const { auth } = usePage().props as AuthProps;

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
            <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/85 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/85">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                    <Link
                        href="/catalog"
                        className="flex items-center gap-2 font-bold"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-lg text-white">
                            +
                        </span>
                        <span>GameCatalog</span>
                    </Link>
                    <nav className="hidden items-center gap-1 md:flex">
                        <Link
                            href="/catalog"
                            className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                        >
                            Catalog
                        </Link>
                        {auth.user && (
                            <Link
                                href="/my-games"
                                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                            >
                                My Games
                            </Link>
                        )}
                        {auth.user && (
                            <Link
                                href="/dashboard"
                                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                            >
                                Dashboard
                            </Link>
                        )}
                        {auth.user?.is_admin && (
                            <Link
                                href="/admin/games"
                                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                            >
                                Admin
                            </Link>
                        )}
                    </nav>
                    <div className="flex items-center gap-2">
                        {auth.user ? (
                            <>
                                <Link
                                    href="/profile"
                                    className="hidden rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 sm:block dark:text-neutral-400 dark:hover:bg-neutral-800"
                                >
                                    {auth.user.name}
                                </Link>
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="rounded-md border border-neutral-200 px-3 py-1.5 text-sm font-medium dark:border-neutral-700"
                                >
                                    Log out
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>
            {header && (
                <div className="border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                        {header}
                    </div>
                </div>
            )}
            <main>{children}</main>
        </div>
    );
}

export function useLibraryActions(
    gameId: number,
    inLibrary: boolean,
    finished: boolean,
) {
    function toggleLibrary() {
        if (inLibrary) {
            router.delete(`/my-games/${gameId}`, { preserveScroll: true });
        } else {
            router.post(`/my-games/${gameId}`, {}, { preserveScroll: true });
        }
    }

    function toggleFinished() {
        router.patch(
            `/my-games/${gameId}`,
            { finished: !finished },
            { preserveScroll: true },
        );
    }

    return { toggleLibrary, toggleFinished };
}
