export type LeaveType = 'PERSONAL' | 'SICK';
export type LeaveStatus = 'APPROVED' | 'REJECTED' | 'PENDING';

export interface Leave {
    id: string;
    title: string;
    description: string;
    days: number;
    type: LeaveType
    status: LeaveStatus
}