import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import SideBar from "./SideBar";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/types";

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("react-router", () => ({
    NavLink: ({ children, to }: { children: React.ReactNode; to: string }) => <a href={to}>{children}</a>,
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

describe("SideBar", () => {
    beforeEach(() => {
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "user-1",
            name: "Ada",
            email: "ada@example.com",
            role: "USER",
        }));
    });

    it("shows issues for non-admin users and hides admin links", () => {
        render(<SideBar />);

        expect(screen.getByRole("link", { name: "Issues" })).toHaveAttribute("href", "/issues");
        expect(screen.queryByRole("link", { name: "Projects" })).not.toBeInTheDocument();
        expect(screen.queryByRole("link", { name: "Admin" })).not.toBeInTheDocument();
    });

    it("shows project and admin links to admins", () => {
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "admin-1",
            name: "Ada",
            email: "ada@example.com",
            role: "ADMIN",
        }));

        render(<SideBar />);

        expect(screen.getByRole("link", { name: "Issues" })).toHaveAttribute("href", "/issues");
        expect(screen.getByRole("link", { name: "Projects" })).toHaveAttribute("href", "/projects");
        expect(screen.getByRole("link", { name: "Admin" })).toHaveAttribute("href", "/admin");
    });
});