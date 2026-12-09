import type { Leave } from "../../types"
import './LeaveCard.css'
interface LeaveCardProp {
    leave: Leave
}
export default function LeaveCard ({leave}: LeaveCardProp) {
    return (
        <>
            <article className="leave-card" key={leave.id}>
                <div className="leave-card__meta_header">
                    <span className={`leave-type leave-type--${leave.type.toLowerCase()}`}>
                        {leave.type === 'PERSONAL' ? 'Personal leave' : 'Sick leave'}
                    </span>
                    <span className="leave-card__days">
                        {leave.days} {leave.days === 1 ? 'day' : 'days'}
                    </span>
                </div>
                <h2 className="leave-card__title">{leave.title}</h2>
                <p className="leave-card__description">{leave.description}</p>
                <div className="leave-card__meta_footer">
                    <span className={`status-type status-type--${leave.status.toLowerCase()}`}>
                        {leave.status ? `${leave.status[0]}${leave.status.slice(1).toLowerCase()}` : ''}
                    </span>
                </div>
            </article>
        </>
    )
}