import type { CatalogGame, GameCategory } from '@/types/game';

export type CatalogPlatform = {
    id: number;
    name: string;
};

export type CatalogPageProps = {
    games: CatalogGame[];
    allCategories: GameCategory[];
    allPlatforms: CatalogPlatform[];
    meta: {
        current_page: number;
        last_page: number;
        total: number;
        from: number;
        to: number;
    };
    filters: {
        search: string;
        categories: (number | string)[];
        platform: number | string | '';
    };
};
