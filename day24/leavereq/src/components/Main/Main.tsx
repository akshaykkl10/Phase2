import { useLeaves } from '../../hooks/useLeaves'
import AddButton from '../AddButton/AddButton'
import { ErrorState } from '../ErrorState/ErrorState'
import LeaveCard from '../LeaveCard/LeaveCard'
import LoadingState from '../LoadingState/LoadingState'
import './Main.css'
import LeaveModal from '../LeaveModal/LeaveModal'
import { useState } from 'react'

export default function Main() {
    const { leaves, setLeaves, loading, error } = useLeaves()
    const [formError, setFormError] = useState('')
    const [isAddModalOpen, setIsAddModalOpen] = useState(false)
    
    return (
        <main className="main-content">
            <section className="main-heading" aria-labelledby="main-title">
                <div>
                    <p className="main-eyebrow">LEAVE MANAGEMENT</p>
                    <h1 className="main-title" id="main-title">Leave Requests</h1>
                    <p className="main-description">
                        Review and manage your time off requests.
                    </p>
                </div>
                {!loading && error === null && leaves !== null && (
                    <div className='counts'>
                        <div>
                            <p className="leave-count">
                                {leaves.length} {leaves.length === 1 ? 'request' : 'requests'}
                            </p>
                        </div>
                        <div className='remain-count'>
                            <p className="remaining-personal">
                                {leaves.reduce((sum, leave) => leave.type === 'PERSONAL' ? leave.days + sum : sum, 0)}/20 Personal Leaves 
                            </p>
                            <p className="remaining-sick">
                                {leaves.reduce((sum, leave) => leave.type === 'SICK' ? leave.days + sum : sum, 0)}/10 Sick Leaves 
                            </p>
                        </div>
                    </div>
                    
                )}
            </section>

            {loading && <LoadingState />}
            {!loading && error !== null && <ErrorState message={error} />}
            {!loading && error === null && (
                leaves?.length ? (
                    <section className="leave-list" aria-label="Leave requests">
                        {leaves.map((leave) => (
                            <LeaveCard key={leave.id} leave={leave} />
                        ))}
                    </section>
                ) : (
                    <section className="empty-state">
                        <h2>No leave requests yet</h2>
                        <p>Your leave requests will appear here.</p>
                    </section>
                )
            )}
            {!loading && error === null && (
                <AddButton onClick={() => {
                    setFormError('')
                    setIsAddModalOpen(true)
                }} />
            )}
            {isAddModalOpen && (
                <LeaveModal 
                setLeaves={setLeaves} 
                error={formError} 
                setError={setFormError} 
                isAddModalOpen={isAddModalOpen} 
                setIsAddModalOpen={setIsAddModalOpen} />
            )}
        </main>
    )
}
