import { useState } from 'react';
import Modal from '@/Components/Modal';

type FinishButtonProps = {
    gameName: string;
    finished: boolean;
    onFinish: () => void;
    className?: string;
};

/** Render the one-way completion action and confirm before marking a game finished. */
export function FinishButton({
    gameName,
    finished,
    onFinish,
    className = '',
}: FinishButtonProps) {
    const [isConfirming, setIsConfirming] = useState(false);

    function confirmFinish() {
        setIsConfirming(false);
        onFinish();
    }

    return (
        <>
            <button
                type="button"
                onClick={() => setIsConfirming(true)}
                disabled={finished}
                aria-label={
                    finished
                        ? `${gameName} is finished`
                        : `Mark ${gameName} as finished`
                }
                title={finished ? 'Already finished' : 'Mark as finished'}
                className={`inline-flex h-9 w-24 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border px-2 text-xs font-semibold transition-colors disabled:cursor-default ${className} ${
                    finished
                        ? 'border-amber-500 bg-amber-400 text-amber-950'
                        : 'border-neutral-200 bg-neutral-100 text-neutral-600 hover:bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-700'
                }`}
            >
                <span aria-hidden="true">🏆</span>
                {finished ? 'Finished' : 'Finish'}
            </button>
            <Modal
                show={isConfirming}
                maxWidth="sm"
                onClose={() => setIsConfirming(false)}
            >
                <div className="p-6">
                    <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                        Mark as finished?
                    </h2>
                    <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
                        Mark {gameName} as finished? This cannot be undone.
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setIsConfirming(false)}
                            className="rounded-md px-3 py-2 text-sm font-medium text-neutral-600 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={confirmFinish}
                            className="rounded-md bg-amber-400 px-3 py-2 text-sm font-semibold text-amber-950 hover:bg-amber-300"
                        >
                            Mark finished
                        </button>
                    </div>
                </div>
            </Modal>
        </>
    );
}
