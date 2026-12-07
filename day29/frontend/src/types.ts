export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type Status = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type Role = 'ADMIN' | 'AGENT' | 'USER';

export interface UserSummary {
    name: string;
    email: string;
    role: Role;
}


export interface Issue {
    id: string;
    created_by_id: string;
    assigned_to_id: string | null;
    title: string;
    description: string;
    priority: Priority;
    status: Status;
    project: {
        name: string;
    };
    createdat: string; // ISO 8601 date string
    updatedat: string; // ISO 8601 date string
    created_by: UserSummary;
    assigned_to: UserSummary | null;
}

export interface IssueForm {
    id: string;
    title: string;
    description: string;
    priority: Priority;
    status: Status;
    project: string;
    assignee: string;
    dueDate: string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface IssuesApiResponse {
    data: Issue[];
    pagination: PaginationMeta;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface LoginResponse {
  data: AuthUser;
  token: string;
}

export type CreateIssueRequest = {
  title: string;
  description: string;
  priority: Priority;
  project: string;
}