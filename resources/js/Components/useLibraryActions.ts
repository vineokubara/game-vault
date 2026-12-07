import { router } from '@inertiajs/react';

/**
 * Provides actions for adding, removing, and marking a library game finished.
 *
 * @param gameId The game identifier.
 * @param inLibrary Whether the game is currently in the user's library.
 * @param finished Whether the game has already been marked finished.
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

    function markFinished() {
        if (finished) {
            return;
        }

        router.patch(
            `/my-games/${gameId}`,
            { finished: true },
            { preserveScroll: true },
        );
    }

    return { toggleLibrary, markFinished };
}
