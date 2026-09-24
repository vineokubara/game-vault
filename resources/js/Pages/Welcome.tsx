import React from 'react';
import { Head } from '@inertiajs/react';

interface User {
    id: number;
    name: string;
    email: string;
}

interface AuthProps {
    user: User | null;
}

interface SplashPageProps {
    auth?: AuthProps;
    appName?: string;
}

const FEATURES = [
    {
        icon: '🎮',
        title: 'Curated Catalog',
        description:
            'Explore an extensive database of titles across all modern and retro platforms.',
    },
    {
        icon: '🎯',
        title: 'Exclusive Filtering',
        description:
            'Find exact matches with precise multi-category and tag-based searches.',
    },
    {
        icon: '⚡',
        title: 'Collection Tracker',
        description:
            'Log your progress, manage your backlog, and showcase your collection.',
    },
];

export default function WelcomePage({
    auth = { user: null },
    appName = 'GAMEVAULT',
}: SplashPageProps) {
    return (
        <>
            <Head title="Welcome" />
            <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-950 p-4 font-sans text-slate-100 selection:bg-purple-500 selection:text-white sm:p-6 lg:p-8">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/10 blur-[130px] sm:h-[700px] sm:w-[700px]" />
                <div className="pointer-events-none absolute left-1/2 top-1/3 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[100px]" />
                <div className="relative z-10 mx-auto w-full max-w-2xl space-y-8 text-center">
                    {}
                    <div className="flex flex-col items-center gap-3">
                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 text-3xl font-black text-white shadow-xl shadow-purple-500/25 ring-1 ring-white/20">
                            G
                        </div>
                    </div>

                    {}
                    <div className="space-y-4">
                        <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-6xl">
                            Welcome to{' '}
                            <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-500 bg-clip-text text-transparent">
                                {appName}
                            </span>
                        </h1>

                        <p className="mx-auto max-w-lg text-base leading-relaxed text-slate-400 sm:text-lg">
                            Your private gaming vault. Sign in or create an
                            account to access our complete catalog, advanced
                            filters, and personalized collection tracking.
                        </p>
                    </div>

                    {}
                    <div className="pt-2">
                        {auth?.user ? (
                            <div className="flex flex-col items-center gap-3">
                                <p className="text-xs font-medium text-slate-400">
                                    Signed in as{' '}
                                    <span className="font-semibold text-purple-300">
                                        {auth.user.name}
                                    </span>
                                </p>
                                <a
                                    href="/catalog"
                                    className="w-full rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 px-10 py-4 text-base font-bold text-white shadow-xl shadow-purple-600/30 transition-all duration-200 hover:scale-[1.02] hover:shadow-purple-600/50 active:scale-[0.98] sm:w-auto"
                                >
                                    Access the Vault
                                </a>
                            </div>
                        ) : (
                            <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-4 sm:flex-row">
                                <a
                                    href="/login"
                                    className="w-full rounded-xl border border-slate-800 bg-slate-900 px-8 py-3.5 text-base font-bold text-slate-200 transition-all duration-200 hover:border-slate-700 hover:bg-slate-800 sm:w-1/2"
                                >
                                    Log In
                                </a>
                                <a
                                    href="/register"
                                    className="w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-8 py-3.5 text-base font-bold text-white shadow-lg shadow-purple-600/25 transition-all duration-200 hover:scale-[1.02] hover:from-purple-500 hover:to-indigo-500 hover:shadow-purple-600/40 active:scale-[0.98] sm:w-1/2"
                                >
                                    Sign Up
                                </a>
                            </div>
                        )}
                    </div>

                    {}
                    <div className="grid grid-cols-1 gap-4 border-t border-slate-900/80 pt-6 sm:grid-cols-3">
                        {FEATURES.map((feat, i) => (
                            <div
                                key={i}
                                className="flex flex-col items-center space-y-2 rounded-2xl border border-slate-800/60 bg-slate-900/40 p-4 text-center backdrop-blur-sm"
                            >
                                <div className="text-2xl">{feat.icon}</div>
                                <h3 className="text-sm font-bold text-slate-200">
                                    {feat.title}
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-400">
                                    {feat.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
