import { router } from '@inertiajs/react';

/**
 * Provides actions for adding, removing, and finishing a library game.
 *
 * @param gameId The game identifier.
 * @param inLibrary Whether the game is currently in the user's library.
 * @param finished Whether the game is currently marked finished.
 */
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
