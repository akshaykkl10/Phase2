import './AddButton.css'

interface AddButtonProps {
    onClick: () => void;
}

export default function AddButton({ onClick }: AddButtonProps) {
    return (
        <button
            className="add-button"
            type="button"
            onClick={onClick}
            aria-label="Add a leave request"
            title="Add a leave request"
        >
            +
        </button>
    )
}