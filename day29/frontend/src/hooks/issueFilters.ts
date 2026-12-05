import type { IssueSummary } from "./apiTypes";

export interface IssueFilters {
    search: string;
    status: string;
    priority: string;
    sortByStatus: boolean;
}

export function filterIssues(issues: IssueSummary[], filters: IssueFilters): IssueSummary[] {
    const query = filters.search.trim().toLocaleLowerCase();
    const filtered = issues.filter(issue => {
        const searchableFields = [
            issue.title,
            issue.description ?? "",
            issue.project.name,
            issue.created_by.name,
            issue.assigned_to?.name ?? "",
        ];
        const matchesSearch = !query || searchableFields.some(field =>
            field.toLocaleLowerCase().includes(query),
        );
        const matchesStatus = !filters.status || issue.status === filters.status;
        const matchesPriority = !filters.priority || issue.priority === filters.priority;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    if (filters.sortByStatus) {
        return filtered.sort((first, second) =>
            first.status.localeCompare(second.status),
        );
    }

    return filtered;
}
