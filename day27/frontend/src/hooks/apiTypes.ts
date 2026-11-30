import type { Role, UserSummary } from "@/types";

export interface PaginatedResponse<T> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface ProjectSummary {
    id: string;
    name: string;
}

export interface IssueSummary {
    id: string;
    created_by_id: string;
    assigned_to_id: string | null;
    title: string;
    description: string | null;
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    status: "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";
    createdat: string; // ISO 8601 date string
    updatedat: string; // ISO 8601 date string
    created_by: UserSummary & { role: Role };
    assigned_to: (UserSummary & { role: Role }) | null;
    project: {
        name: string;
    };
}
