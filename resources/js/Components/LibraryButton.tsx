import { ConfirmRemovalButton } from '@/Components/ConfirmRemovalButton';

type LibraryButtonProps = {
    gameName: string;
    inLibrary: boolean;
    onToggle: () => void;
    variant?: 'icon' | 'text';
    className?: string;
};

export function LibraryButton({
    gameName,
    inLibrary,
    onToggle,
    variant = 'icon',
    className,
}: LibraryButtonProps) {
    const iconClassName = `flex items-center justify-center rounded-full bg-white/95 text-2xl leading-none shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 dark:bg-neutral-900/95 dark:focus:ring-offset-neutral-900 ${
        inLibrary
            ? 'text-red-600 hover:bg-red-50 focus:ring-red-500 dark:text-red-400 dark:hover:bg-neutral-800'
            : 'text-green-600 hover:bg-green-50 focus:ring-green-500 dark:text-green-400 dark:hover:bg-neutral-800'
    }`;

    if (inLibrary) {
        return (
            <ConfirmRemovalButton
                gameName={gameName}
                onConfirm={onToggle}
                className={`${iconClassName} ${className ?? 'h-9 w-9'}`}
            >
                -
            </ConfirmRemovalButton>
        );
    }

    return (
        <button
            type="button"
            onClick={onToggle}
            aria-label="Add to library"
            title="Add to library"
            className={
                variant === 'icon'
                    ? `${iconClassName} ${className ?? 'h-9 w-9'}`
                    : (className ??
                      'rounded-lg border border-neutral-200 px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800')
            }
        >
            {variant === 'icon' ? '+' : 'Add to library'}
        </button>
    );
}
