import React, { useState, useEffect } from 'react';

export type Game = {
    id: number;
    name: string;
    thumbnail: string | null;
    release_date: string | null;
    finished: boolean;
    ratings: RatingsState | null;
};

export interface RatingsState {
    overall: number | null;
    visuals: number | null;
    audio: number | null;
    narrative: number | null;
    gameplay: number | null;
}

export interface RatingModalProps {
    game: Game | null;
    onClose: () => void;
    error?: string | null;
    onSubmitRating?: (
        gameId: number,
        ratings: RatingsState,
    ) => Promise<void> | void;
    isSubmitting?: boolean;
}

const CATEGORIES: { key: keyof RatingsState; label: string }[] = [
    { key: 'overall', label: 'Overall' },
    { key: 'gameplay', label: 'Gameplay' },
    { key: 'visuals', label: 'Visuals' },
    { key: 'audio', label: 'Audio' },
    { key: 'narrative', label: 'Narrative' },
];

const INITIAL_RATINGS: RatingsState = {
    overall: 0,
    gameplay: null,
    visuals: null,
    audio: null,
    narrative: null,
};

/** Render the rating editor, prefilled when the game already has a rating. */
export function RatingModal({
    game,
    onClose,
    error,
    onSubmitRating,
    isSubmitting,
}: RatingModalProps) {
    const [ratings, setRatings] = useState<RatingsState>(INITIAL_RATINGS);
    const [hoveredStar, setHoveredStar] = useState<{
        category: keyof RatingsState | null;
        star: number;
    }>({
        category: null,
        star: 0,
    });

    useEffect(() => {
        setRatings(game?.ratings ?? INITIAL_RATINGS);
    }, [game]);

    if (!game) return null;

    // Toggle category rating: reset to 0 if clicking the currently active star rating
    const handleRateCategory = (
        category: keyof RatingsState,
        score: number,
    ) => {
        setRatings((prev) => ({
            ...prev,
            [category]: prev[category] === score ? 0 : score,
        }));
    };

    const handleSubmit = async () => {
        try {
            await onSubmitRating?.(game.id, ratings);
            onClose();
        } catch {
            return;
        }
    };

    const isSubmitDisabled = !Object.values(ratings).some((score) => score > 0);

    return (
        <div
            onClick={onClose}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1000,
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    backgroundColor: '#18181b',
                    color: '#ffffff',
                    padding: '28px',
                    borderRadius: '12px',
                    maxWidth: '450px',
                    width: '90%',
                    border: '1px solid #27272a',
                    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)',
                }}
            >
                <h2
                    style={{
                        marginTop: 0,
                        marginBottom: '14px',
                        fontSize: '20px',
                        textAlign: 'center',
                    }}
                >
                    Rate "{game.name}"
                </h2>

                {error && (
                    <p role="alert" className="mb-4 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {/* Rating Rows */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                    }}
                >
                    {CATEGORIES.map(({ key, label }) => {
                        const currentScore = ratings[key];
                        const isHoveringThisCategory =
                            hoveredStar.category === key;

                        return (
                            <div
                                key={key}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    paddingBottom: '8px',
                                    borderBottom: '1px solid #27272a',
                                }}
                            >
                                <span
                                    style={{
                                        fontWeight:
                                            key === 'overall' ? '600' : '400',
                                        fontSize: '15px',
                                    }}
                                >
                                    {label}
                                </span>

                                <div style={{ display: 'flex', gap: '4px' }}>
                                    {[1, 2, 3, 4, 5].map((star) => {
                                        const activeHover =
                                            isHoveringThisCategory
                                                ? hoveredStar.star
                                                : 0;
                                        const isFilled =
                                            star <=
                                            (activeHover || currentScore || 0);

                                        return (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() =>
                                                    handleRateCategory(
                                                        key,
                                                        star,
                                                    )
                                                }
                                                onMouseEnter={() =>
                                                    setHoveredStar({
                                                        category: key,
                                                        star,
                                                    })
                                                }
                                                onMouseLeave={() =>
                                                    setHoveredStar({
                                                        category: null,
                                                        star: 0,
                                                    })
                                                }
                                                style={{
                                                    background: 'none',
                                                    border: 'none',
                                                    cursor: 'pointer',
                                                    fontSize: '22px',
                                                    color: isFilled
                                                        ? '#fbbf24'
                                                        : '#3f3f46',
                                                    transition:
                                                        'color 0.1s ease, transform 0.1s ease',
                                                    transform:
                                                        isHoveringThisCategory &&
                                                        star <= hoveredStar.star
                                                            ? 'scale(1.15)'
                                                            : 'scale(1)',
                                                    padding: '0 2px',
                                                }}
                                            >
                                                ★
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Modal Actions */}
                <div
                    style={{ display: 'flex', gap: '12px', marginTop: '28px' }}
                >
                    <button
                        type="button"
                        onClick={onClose}
                        style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor: 'transparent',
                            color: '#a1a1aa',
                            border: '1px solid #3f3f46',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontWeight: '500',
                        }}
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={isSubmitDisabled || isSubmitting}
                        style={{
                            flex: 1,
                            padding: '10px',
                            backgroundColor:
                                isSubmitDisabled || isSubmitting
                                    ? '#27272a'
                                    : '#2563eb',
                            color:
                                isSubmitDisabled || isSubmitting
                                    ? '#71717a'
                                    : '#ffffff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor:
                                isSubmitDisabled || isSubmitting
                                    ? 'not-allowed'
                                    : 'pointer',
                            fontWeight: '600',
                        }}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default RatingModal;
