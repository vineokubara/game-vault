type RateButtonProps = {
    // rated: boolean;
    onOpenRatingModal: () => void;
};

export function RateButton({ onOpenRatingModal }: RateButtonProps) {
    return (
        <button
            onClick={onOpenRatingModal}
            style={{
                padding: '5px',
                backgroundColor: '#3b82f6',
                color: '#fff',
                border: 'none',
                borderRadius: '3px',
                cursor: 'pointer',
                fontWeight: '600',
            }}
        >
            Rate
        </button>
    );
}
