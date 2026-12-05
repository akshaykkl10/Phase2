import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";
import { useNavigate } from "react-router";
import { APIClient, APIError } from "@/api/apiClient";
import type { AuthUser, LoginResponse } from "@/types"

type AuthContextValue = {
    user: AuthUser | null;
    authError: string | null;
    setAuthError: (error: string | null) => void;
    token: string | null;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => void;
};

type CurrentUserResponse = {
  data: AuthUser;
};


const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({children}: {children : ReactNode}) {
    const navigate = useNavigate();
    const [user, setUser] = useState<AuthUser | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [authError, setAuthError] = useState<string | null>(null);
    function clearSession() {
        sessionStorage.removeItem("accessToken");
        // You can also clear any other user-related state here if needed
        setUser(null);
        setToken(null);
    }

    useEffect(() => {
      async function onRefresh() {
        const accessToken = sessionStorage.getItem("accessToken");
        if (!accessToken) {
            setIsLoading(false);
            return;
        }
        if (accessToken) {
          setIsLoading(true);
          try {
            const headers = {
                'Content-Type': 'application/json',
                'authorization': `Bearer ${accessToken}`
            }
            const response = await APIClient<CurrentUserResponse>(
                '/auth/me', 
                'POST', 
                headers, 
                undefined,
                undefined,
                accessToken
            );  
            setUser(response.data);
            setToken(accessToken);
          } catch (error) {
            console.error("Session refresh failed:", error);
            if (error instanceof APIError) {
                setAuthError(error.code);
                clearSession(); // clear user, token, and sessionStorage
                // navigate('/login', { replace: true }); // redirect to login page
            } else if (error instanceof Error) {
                setAuthError(
                    error instanceof Error ? error.message : "Could not verify the session.",
                );
            }
          } finally {
            setIsLoading(false);
          }
        }
      }
      void onRefresh();
    }, [navigate]);

    async function login(email: string, password: string) {
        setIsLoading(true);
        try {
            const response = await APIClient<LoginResponse>('/auth/login', 'POST', {'Content-Type': 'application/json'}, {email, password});
            setUser(response.data);
            setToken(response.token);
            setAuthError(null);
            sessionStorage.setItem("accessToken", response.token)
        } finally {
            setIsLoading(false);
        }
    }

    function logout() {
        setUser(null);
        setToken(null);
        sessionStorage.removeItem("accessToken");
    }

    const value: AuthContextValue = {
        user,
        authError,
        setAuthError,
        token,
        isLoading,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
