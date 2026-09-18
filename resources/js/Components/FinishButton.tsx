type FinishButtonProps = {
    finished: boolean;
    onToggle: () => void;
};

export function FinishButton({ finished, onToggle }: FinishButtonProps) {
    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label={finished ? 'Mark unfinished' : 'Mark finished'}
            title={finished ? 'Mark unfinished' : 'Mark finished'}
            className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors ${
                finished
                    ? 'bg-amber-400 text-amber-950 hover:bg-amber-300'
                    : 'bg-neutral-100 text-neutral-500 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
            }`}
        >
            <span
                aria-hidden="true"
                className={finished ? undefined : 'grayscale opacity-50'}
            >
                🏆
            </span>
            Finished
        </button>
    );
}
