import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginCard from "./LoginCard";
import { useAuth } from "@/context/AuthContext";

const { mockLogin, mockNavigate } = vi.hoisted(() => ({
    mockLogin: vi.fn(),
    mockNavigate: vi.fn(),
}));

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("react-router", () => ({
    useNavigate: () => mockNavigate,
}));

const mockUseAuth = vi.mocked(useAuth);

describe("LoginCard", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        mockLogin.mockResolvedValue(undefined);
        mockUseAuth.mockReturnValue({
            user: null,
            authError: null,
            setAuthError: vi.fn(),
            token: null,
            isLoading: false,
            login: mockLogin,
            logout: vi.fn(),
        });
    });

    it("requires both email and password before attempting login", () => {
        render(<LoginCard />);
        fireEvent.click(screen.getByRole("button", { name: "Submit" }));

        expect(screen.getByText("Email and password are required.")).toBeInTheDocument();
        expect(mockLogin).not.toHaveBeenCalled();
    });

    it("logs in with entered credentials and navigates to the dashboard", async () => {
        const user = userEvent.setup();
        render(<LoginCard />);

        await user.type(screen.getByLabelText("Email"), "ada@example.com");
        await user.type(screen.getByLabelText("Password"), "secret");
        await user.click(screen.getByRole("button", { name: "Submit" }));

        await waitFor(() => {
            expect(mockLogin).toHaveBeenCalledWith("ada@example.com", "secret");
        });
        expect(mockNavigate).toHaveBeenCalledWith("/dashboard", { replace: true });
    });

    it("shows an error when login fails", async () => {
        mockLogin.mockRejectedValue(new Error("Invalid credentials"));
        const user = userEvent.setup();
        render(<LoginCard />);

        await user.type(screen.getByLabelText("Email"), "ada@example.com");
        await user.type(screen.getByLabelText("Password"), "wrong");
        await user.click(screen.getByRole("button", { name: "Submit" }));

        expect(await screen.findByText("Invalid credentials")).toBeInTheDocument();
    });
});