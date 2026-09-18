import { useId, useState, type ReactNode } from 'react';

type ConfirmRemovalButtonProps = {
    gameName: string;
    onConfirm: () => void;
    className: string;
    children: ReactNode;
};

export function ConfirmRemovalButton({
    gameName,
    onConfirm,
    className,
    children,
}: ConfirmRemovalButtonProps) {
    const [isOpen, setIsOpen] = useState(false);
    const titleId = useId();

    function confirmRemoval() {
        setIsOpen(false);
        onConfirm();
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="Remove from library"
                title="Remove from library"
                className={className}
            >
                {children}
            </button>
            {isOpen && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-neutral-950/50 p-4"
                    role="presentation"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="w-full max-w-sm rounded-xl border border-neutral-200 bg-white p-6 shadow-2xl dark:border-neutral-700 dark:bg-neutral-900"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby={titleId}
                        onClick={(event) => event.stopPropagation()}
                    >
                        <h2
                            id={titleId}
                            className="text-lg font-semibold text-neutral-900 dark:text-neutral-100"
                        >
                            Remove game?
                        </h2>
                        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                            Remove {gameName} from your library?
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={confirmRemoval}
                                className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
