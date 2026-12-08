import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RequireAuth from "./RequireAuth";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/types";

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("react-router", () => ({
    Link: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
}));

const mockUseAuth = vi.mocked(useAuth);

function createAuthValue(user: AuthUser | null, isLoading = false, authError: string | null = null) {
    return {
        user,
        authError,
        setAuthError: vi.fn(),
        token: null,
        isLoading,
        login: async () => {},
        logout: vi.fn(),
    };
}

describe("RequireAuth", () => {
    beforeEach(() => {
        mockUseAuth.mockReturnValue(createAuthValue(null));
    });

    it("shows a loading message while authentication is loading", () => {
        mockUseAuth.mockReturnValue(createAuthValue(null, true));

        render(<RequireAuth><p>Private content</p></RequireAuth>);

        expect(screen.getByText("Loading...")).toBeInTheDocument();
        expect(screen.queryByText("Private content")).not.toBeInTheDocument();
    });

    it("renders protected content for an authenticated user", () => {
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "user-1",
            name: "Ada",
            email: "ada@example.com",
            role: "USER",
        }));

        render(<RequireAuth><p>Private content</p></RequireAuth>);

        expect(screen.getByText("Private content")).toBeInTheDocument();
    });

    it("offers a login link when no user is authenticated", () => {
        render(<RequireAuth><p>Private content</p></RequireAuth>);

        expect(screen.getByRole("link", { name: "Go to Login" })).toHaveAttribute("href", "/login");
        expect(screen.queryByText("Private content")).not.toBeInTheDocument();
    });

    it("explains an expired session and links to login", () => {
        mockUseAuth.mockReturnValue(createAuthValue(null, false, "TOKEN_EXPIRED"));

        render(<RequireAuth><p>Private content</p></RequireAuth>);

        expect(screen.getByText("Your session has expired. Please log in again.")).toBeInTheDocument();
        expect(screen.getByRole("link", { name: "Go to Login" })).toHaveAttribute("href", "/login");
    });
});