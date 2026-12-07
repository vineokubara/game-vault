import { Link, usePage } from '@inertiajs/react';
import type { PropsWithChildren, ReactNode } from 'react';

type Props = PropsWithChildren<{ header?: ReactNode }>;

type AuthProps = {
    auth: {
        user: {
            name: string;
            email: string;
            avatar_url?: string | null;
            is_admin?: boolean;
        } | null;
    };
};

/** Render the shared navigation with active-route styling. */
export function Navbar({ children, header }: Props) {
    const { auth } = usePage().props as AuthProps;
    const { url } = usePage();
    const currentPath = url.split('?')[0];
    const [firstName] = auth.user?.name.trim().split(/\s+/) ?? ['U'];
    const avatarInitial = firstName.charAt(0).toUpperCase() || 'U';
    const avatarSource = auth.user?.avatar_url ?? null;

    return (
        <div className="min-h-screen bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100">
            <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/85 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/85">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
                    <Link
                        href="/"
                        className="flex items-center gap-2 font-bold"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-lg text-white">
                            +
                        </span>
                        <span>Game Vault</span>
                    </Link>
                    <nav className="hidden items-center gap-1 md:flex">
                        <Link
                            href="/catalog"
                            aria-current={
                                currentPath === '/catalog' ? 'page' : undefined
                            }
                            className={`rounded-md px-3 py-2 text-sm font-medium ${currentPath === '/catalog' ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'}`}
                        >
                            Catalog
                        </Link>
                        {!auth.user?.is_admin && (
                            <Link
                                href="/my-games"
                                aria-current={
                                    currentPath.startsWith('/my-games')
                                        ? 'page'
                                        : undefined
                                }
                                className={`rounded-md px-3 py-2 text-sm font-medium ${currentPath.startsWith('/my-games') ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'}`}
                            >
                                My Games
                            </Link>
                        )}
                        {auth.user && (
                            <Link
                                href="/dashboard"
                                aria-current={
                                    currentPath === '/dashboard'
                                        ? 'page'
                                        : undefined
                                }
                                className={`rounded-md px-3 py-2 text-sm font-medium ${currentPath === '/dashboard' ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'}`}
                            >
                                Dashboard
                            </Link>
                        )}
                        {auth.user?.is_admin && (
                            <div className="group relative">
                                <button
                                    type="button"
                                    aria-haspopup="true"
                                    aria-current={
                                        currentPath.startsWith('/admin')
                                            ? 'page'
                                            : undefined
                                    }
                                    className={`rounded-md px-3 py-2 text-sm font-medium ${currentPath.startsWith('/admin') ? 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'}`}
                                >
                                    Manage
                                </button>
                                <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                                    <div className="w-44 overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
                                        <Link
                                            href="/admin/games"
                                            aria-current={
                                                currentPath.startsWith(
                                                    '/admin/games',
                                                )
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className={`block px-4 py-2 text-sm ${currentPath.startsWith('/admin/games') ? 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                        >
                                            Games
                                        </Link>
                                        <Link
                                            href="/admin/categories"
                                            aria-current={
                                                currentPath.startsWith(
                                                    '/admin/categories',
                                                )
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className={`block px-4 py-2 text-sm ${currentPath.startsWith('/admin/categories') ? 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                        >
                                            Categories
                                        </Link>
                                        <Link
                                            href="/admin/platforms"
                                            aria-current={
                                                currentPath.startsWith(
                                                    '/admin/platforms',
                                                )
                                                    ? 'page'
                                                    : undefined
                                            }
                                            className={`block px-4 py-2 text-sm ${currentPath.startsWith('/admin/platforms') ? 'bg-indigo-600 text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:text-white dark:hover:bg-indigo-400' : 'text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800'}`}
                                        >
                                            Platforms
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </nav>
                    <div className="flex items-center gap-2">
                        {auth.user ? (
                            <div className="relative">
                                <details className="group">
                                    <summary className="flex h-9 w-9 cursor-pointer list-none items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white marker:hidden focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-neutral-950">
                                        {avatarSource ? (
                                            <img
                                                src={avatarSource}
                                                alt="Avatar preview"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            avatarInitial
                                        )}
                                    </summary>
                                    <div className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-lg border border-neutral-200 bg-white py-1 shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                                        >
                                            Profile
                                        </Link>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="block w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                                        >
                                            Log out
                                        </Link>
                                    </div>
                                </details>
                            </div>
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
