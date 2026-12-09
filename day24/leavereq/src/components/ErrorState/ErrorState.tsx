import './ErrorState.css'

interface ErrorStateProp {
    message: string;
}

export function ErrorState({message}: ErrorStateProp) {
    function handleClick(): void {
        window.location.reload()
    }

    return (
        <section className="error-state" role="alert">
            <span className="error-state__icon" aria-hidden="true">!</span>
            <h2 className="error-state__title">Unable to load leave requests</h2>
            <p className="error-state__message">{message}</p>
            <button className="error-state__retry" onClick={handleClick}>
                Try again
            </button>
        </section>
    )
}