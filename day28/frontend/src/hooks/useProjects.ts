import { useCallback, useEffect, useState } from "react";
import { APIClient } from "@/api/apiClient";
import type { PaginatedResponse, ProjectSummary } from "./apiTypes";

interface UseProjectsResult {
    projects: ProjectSummary[];
    loading: boolean;
    error: string | null;
    reload: () => void;
}

export function useProjects(): UseProjectsResult {
    const [projects, setProjects] = useState<ProjectSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [requestNumber, setRequestNumber] = useState(0);

    const reload = useCallback(() => {
        setRequestNumber(current => current + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        async function loadProjects() {
            setLoading(true);
            setError(null);

            try {
                const response: PaginatedResponse<ProjectSummary> = await APIClient(
                    "/projects",
                    "GET",
                    {},
                    undefined,
                    controller.signal,
                );
                setProjects(response.data);
            } catch (caught: unknown) {
                if (controller.signal.aborted) return;
                setError(
                    caught instanceof Error ? caught.message : "Could not load projects.",
                );
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }

        void loadProjects();
        return () => controller.abort();
    }, [requestNumber]);

    return { projects, loading, error, reload };
}