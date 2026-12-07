import type { GameCategory } from '@/types/game';

export type AdminGameListItem = {
    id: number;
    name: string;
    thumbnail: string | null;
    categories: Pick<GameCategory, 'name' | 'color'>[];
};

export type AdminGameEditData = {
    id: number;
    name: string;
    description: string | null;
    release_date: string | null;
    thumbnail: string | null;
    developer: string | null;
    category_ids: number[];
    platform_ids: number[];
} | null;

export type AdminCategoryListItem = GameCategory & {
    games_count: number;
};

export type AdminPlatformListItem = {
    id: number;
    name: string;
    games_count: number;
};

export type AdminGamesIndexPageProps = {
    games: AdminGameListItem[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: { search: string };
};

export type AdminGameEditPageProps = {
    game: AdminGameEditData;
    allCategories: GameCategory[];
    allDevelopers: string[];
    allPlatforms: { id: number; name: string }[];
};

export type AdminCategoriesIndexPageProps = {
    categories: AdminCategoryListItem[];
};

export type AdminCategoryEditPageProps = {
    category: GameCategory | null;
};

export type AdminPlatformsIndexPageProps = {
    platforms: AdminPlatformListItem[];
};

export type AdminPlatformEditPageProps = {
    platform: Pick<AdminPlatformListItem, 'id' | 'name'> | null;
};
