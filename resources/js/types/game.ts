export type GameRating = {
    overall: number | null;
    visuals: number | null;
    audio: number | null;
    narrative: number | null;
    gameplay: number | null;
};

export type GameCategory = {
    id: number;
    name: string;
    color: string | null;
};

export type LibraryGame = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    finished: boolean;
    ratings: GameRating | null;
};

export type CatalogGame = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    developer: { id: number; name: string } | null;
    in_library: boolean;
    finished: boolean;
};

export type GameDetails = {
    id: number;
    name: string;
    thumbnail: string | null;
    description: string | null;
    release_date: string | null;
    developer: { id: number; name: string } | null;
    categories: GameCategory[];
    media: { id: number; url: string; type: string }[];
    ratings: GameRating | null;
};

export type GameShowPageProps = {
    game: GameDetails;
    inLibrary: boolean;
    finished: boolean;
};

export type MyGamesPageProps = {
    games: LibraryGame[];
};
