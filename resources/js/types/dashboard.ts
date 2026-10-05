export type DashboardPageProps = {
    stats: {
        total_games: number;
        finished_games: number;
        categories_count: number;
    };
    category_breakdown: {
        name: string;
        count: number;
        color: string | null;
    }[];
};
