import type { CreateIssueRequest, Issue } from "@/types";
import { APIClient } from "./apiClient";

export default async function addIssue(issue: CreateIssueRequest, token: string | undefined): Promise<Issue> {
    const response = await APIClient<{ data: Issue }>(
        '/issues',
        'POST',
        {
            'Content-Type': 'application/json'
        },
        issue,
        undefined,
        token
    );
    return response.data;
}