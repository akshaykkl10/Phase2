import { useCallback, useEffect, useState } from "react";
import { APIClient } from "@/api/apiClient";
import type { IssueSummary, PaginatedResponse } from "./apiTypes";

interface UseIssuesResult {
    issues: IssueSummary[];
    loading: boolean;
    error: string | null;
    reload: () => void;
}

export function useIssues(): UseIssuesResult {
    const [issues, setIssues] = useState<IssueSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [requestNumber, setRequestNumber] = useState(0);

    const reload = useCallback(() => {
        setRequestNumber(current => current + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadIssues() {
            setLoading(true);
            setError(null);

            try {
                const response: PaginatedResponse<IssueSummary> = await APIClient(
                    "/issues",
                    "GET",
                    {},
                    undefined,
                    controller.signal,
                );
                setIssues(response.data);
            } catch (caught: unknown) {
                if (controller.signal.aborted) return;
                setError(
                    caught instanceof Error ? caught.message : "Could not load issues.",
                );
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        void loadIssues();
        return () => controller.abort();
    }, [requestNumber]);

    return { issues, loading, error, reload };
}