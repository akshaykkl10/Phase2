import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Header from "./Header";
import { useAuth } from "@/context/AuthContext";
import type { AuthUser } from "@/types";
import userEvent from "@testing-library/user-event";

const { mockLogout, mockNavigate } = vi.hoisted(() => ({
    mockLogout: vi.fn(),
    mockNavigate: vi.fn(),
}));

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("react-router", () => ({
    useNavigate: () => mockNavigate,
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
        logout: mockLogout,
    };
}

describe("Header", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockUseAuth.mockReturnValue(createAuthValue({
            id: "user-1",
            name: "Ada Lovelace",
            email: "ada@example.com",
            role: "USER",
        }));
    });

    it("renders the app title, navigation, and current user's initials", () => {
        render(<Header />);

        expect(screen.getByRole("heading", { name: "Issue Manager" })).toBeInTheDocument();
        expect(screen.getByText("Home")).toBeInTheDocument();
        expect(screen.getByText("About")).toBeInTheDocument();
        expect(screen.getByText("AL")).toBeInTheDocument();
    });

    it("logs out and navigates to login when Logout is clicked", async () => {
        render(<Header />);
        const user = userEvent.setup();
        await user.click(screen.getByText("Logout"));

        expect(mockLogout).toHaveBeenCalledOnce();
        expect(mockNavigate).toHaveBeenCalledWith("/login", { replace: true });
    });

    it("shows a generic user avatar when no user is signed in", () => {
        mockUseAuth.mockReturnValue(createAuthValue(null));

        render(<Header />);

        expect(screen.getByText("U")).toBeInTheDocument();
    });
});