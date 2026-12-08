import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RequireRole from "./RequireRole";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/types";

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@/pages/RestrictedPage", () => ({
    default: () => <h1>Restricted Page</h1>,
}));

const mockUseAuth = vi.mocked(useAuth);

function createAuthValue(user: AuthUser | null) {
    return {
        user,
        authError: null,
        setAuthError: vi.fn(),
        token: null,
        isLoading: false,
        login: async () => {},
        logout: vi.fn(),
    };
}

describe("RequireRole", () => {
    beforeEach(() => {
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "admin-1",
            name: "Ada",
            email: "ada@example.com",
            role: "ADMIN",
        }));
    });

    it("renders content when the user's role is allowed", () => {
        render(<RequireRole allowedRoles={["ADMIN"]}><p>Admin content</p></RequireRole>);

        expect(screen.getByText("Admin content")).toBeInTheDocument();
    });

    it("shows the restricted page when the user's role is not allowed", () => {
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "user-1",
            name: "Ada",
            email: "ada@example.com",
            role: "USER",
        }));

        render(<RequireRole allowedRoles={["ADMIN"]}><p>Admin content</p></RequireRole>);

        expect(screen.getByRole("heading", { name: "Restricted Page" })).toBeInTheDocument();
        expect(screen.queryByText("Admin content")).not.toBeInTheDocument();
    });

    it("shows a not-logged-in message when there is no user", () => {
        mockUseAuth.mockReturnValue(createAuthValue(null));

        render(<RequireRole allowedRoles={["ADMIN"]}><p>Admin content</p></RequireRole>);

        expect(screen.getByText("You are not logged in.")).toBeInTheDocument();
    });
});