import  { useEffect, useRef, type FormEvent, type SetStateAction } from "react"
import React from "react"
import type { Leave, LeaveType } from "../../types"

interface LeaveModalProps {
    setLeaves: React.Dispatch<SetStateAction<Leave[] | null>>
    error: string;
    setError: React.Dispatch<SetStateAction<string>>
    isAddModalOpen: boolean
    setIsAddModalOpen: React.Dispatch<SetStateAction<boolean>>
}

export default function LeaveModal ({setLeaves, error, setError, isAddModalOpen, setIsAddModalOpen}: LeaveModalProps) {
    
    const dialogRef = useRef<HTMLDialogElement>(null)
    useEffect(() => {
        const dialog = dialogRef.current
        if (isAddModalOpen && dialog && !dialog.open) {
            dialog.showModal()
        }
    }, [isAddModalOpen])

    function handleAddLeave(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        const title = String(formData.get('title') ?? '').trim()
        const description = String(formData.get('description') ?? '').trim()
        const days = Number(formData.get('days'))
        const typeValue = formData.get('type')

        if (!title || !description || !Number.isInteger(days) || days < 1) {
            setError('Enter a title, description, and a valid number of days.')
            return
        }
        if (typeValue !== 'PERSONAL' && typeValue !== 'SICK') {
            setError('Select a valid leave type.')
            return
        }

        const type: LeaveType = typeValue
        setLeaves((currentLeaves) => [
            {
                id: crypto.randomUUID(),
                title,
                description,
                days,
                type,
                status: 'PENDING',
            },
            ...(currentLeaves ?? []),
        ])
        setIsAddModalOpen(false)
    }
    return (
        <>
            <dialog
                className="leave-modal"
                ref={dialogRef}
                aria-labelledby="leave-modal-title"
                onClose={() => setIsAddModalOpen(false)}
            >
                <form className="leave-modal__form" onSubmit={handleAddLeave}>
                    <div className="leave-modal__heading">
                        <div>
                            <h2 id="leave-modal-title">Add leave request</h2>
                            <p>Enter the details for your time off.</p>
                        </div>
                        <button
                            className="leave-modal__close"
                            type="button"
                            aria-label="Close form"
                            onClick={() => setIsAddModalOpen(false)}
                        >
                            ×
                        </button>
                    </div>

                    {error && (
                        <p className="leave-modal__error" role="alert">
                            {error}
                        </p>
                    )}

                    <label className="leave-modal__field">
                        <span>Title</span>
                        <input name="title" type="text" required maxLength={80} autoFocus />
                    </label>

                    <label className="leave-modal__field">
                        <span>Description</span>
                        <textarea name="description" required maxLength={300} rows={3} />
                    </label>

                    <div className="leave-modal__row">
                        <label className="leave-modal__field">
                            <span>Leave type</span>
                            <select name="type" defaultValue="PERSONAL" required>
                                <option value="PERSONAL">Personal</option>
                                <option value="SICK">Sick</option>
                            </select>
                        </label>

                        <label className="leave-modal__field">
                            <span>Days</span>
                            <input name="days" type="number" min="1" step="1" required />
                        </label>
                    </div>

                    <div className="leave-modal__actions">
                        <button
                            className="leave-modal__cancel"
                            type="button"
                            onClick={() => setIsAddModalOpen(false)}
                        >
                            Cancel
                        </button>
                        <button className="leave-modal__submit" type="submit">
                            Add request
                        </button>
                    </div>
                </form>
            </dialog>
        </>
    )
}