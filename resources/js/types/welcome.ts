import type { User } from '@/types';

export type WelcomePageProps = {
    auth?: { user: User | null };
    appName?: string;
};
