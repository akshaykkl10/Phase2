import { useCallback, useEffect, useState } from "react";
import { APIClient, APIError } from "@/api/apiClient";
import type { PaginatedResponse, ProjectSummary } from "./apiTypes";
import { useAuth } from "@/context/AuthContext";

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
    const {token, setAuthError} = useAuth();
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
                    token || undefined
                );
                setProjects(response.data);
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
                            : "Could not load projects.",
                );
            } finally {
                if (!controller.signal.aborted) setLoading(false);
            }
        }
        
        void loadProjects();
        return () => controller.abort();
    }, [requestNumber, token, setAuthError]);

    return { projects, loading, error, reload };
}