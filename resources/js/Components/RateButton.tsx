type RateButtonProps = {
    gameName: string;
    rated: boolean;
    onOpenRatingModal: () => void;
    className?: string;
};

/** Render a rating action that reflects whether the game has a saved rating. */
export function RateButton({
    gameName,
    rated,
    onOpenRatingModal,
    className = '',
}: RateButtonProps) {
    return (
        <button
            type="button"
            onClick={onOpenRatingModal}
            aria-label={`${rated ? 'Edit' : 'Add'} rating for ${gameName}`}
            className={`inline-flex h-9 w-24 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border px-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-neutral-900 ${className} ${rated ? 'border-emerald-700 bg-emerald-600 text-white hover:bg-emerald-700' : 'border-neutral-200 bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'}`}
        >
            <span aria-hidden="true">{rated ? '★' : '☆'}</span>
            {rated ? 'Rated' : 'Rate'}
        </button>
    );
}
