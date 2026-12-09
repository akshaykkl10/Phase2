import React, { useEffect, useState, type SetStateAction } from "react";
import type { Leave } from "../types";
import leavesData from "../leaves.json";

export interface LeaveState {
    leaves: Leave[] | null;
    setLeaves: React.Dispatch<SetStateAction<Leave[] | null>>;
    loading: boolean;
    setLoading: React.Dispatch<SetStateAction<boolean>>;
    error: string | null;
    setError: React.Dispatch<SetStateAction<string | null>>;
}


export function useLeaves(): LeaveState {
    const [leaves, setLeaves] = useState<Leave[] | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        function loadLeave() {
            try {
                setLoading(true)
                const timeout = window.setTimeout(() => {
                    setLeaves(leavesData as Leave[]);
                    setLoading(false)
                }, 1000);
                // throw new Error('Cant Fetch Leaves')
                return () => window.clearTimeout(timeout);
                
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                }
            } 
        }
        loadLeave();
    }, []);
    return {
        leaves,
        setLeaves,
        loading,
        setLoading,
        error, 
        setError
    }
}