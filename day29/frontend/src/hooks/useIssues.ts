import { useCallback, useEffect, useState } from "react";
import { APIClient, APIError } from "@/api/apiClient";
import type { PaginatedResponse } from "./apiTypes";
import { useAuth } from "@/context/AuthContext";
import type { Issue } from "@/types";

interface UseIssuesResult {
    issues: Issue[];
    setIssues: React.Dispatch<React.SetStateAction<Issue[]>>;
    loading: boolean;
    error: string | null;
    reload: () => void;
}

export function useIssues(): UseIssuesResult {
    const [issues, setIssues] = useState<Issue[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [requestNumber, setRequestNumber] = useState(0);

    const reload = useCallback(() => {
        setRequestNumber(current => current + 1);
    }, []);

    const {token, setAuthError} = useAuth();
    useEffect(() => {
        const controller = new AbortController();

        async function loadIssues() {
            setLoading(true);
            setError(null);

            try {
                const response: PaginatedResponse<Issue> = await APIClient<PaginatedResponse<Issue>>(
                    "/issues",
                    "GET",
                    {},
                    undefined,
                    controller.signal,
                    token || undefined
                );
                setIssues(response.data);
            } catch (caught: unknown) {
                if (controller.signal.aborted) return;
                if (caught instanceof APIError && caught.status === 401) {
                    setAuthError(caught.code);
                    return;
                }
                setError(
                    caught instanceof APIError
                        ? caught.code
                        : caught instanceof Error
                            ? caught.message
                            : "Could not load issues.",
                );
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        void loadIssues();
        return () => controller.abort();
    }, [requestNumber, token, setAuthError]);

    return { issues, setIssues, loading, error, reload };
}