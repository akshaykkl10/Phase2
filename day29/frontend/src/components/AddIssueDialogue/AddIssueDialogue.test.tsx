import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AddIssueDialogue from "./AddIssueDialogue";
import { useAuth } from "@/context/AuthContext";
import { useProjects } from "@/hooks/useProjects";
import type { Issue } from "@/types";
import userEvent from "@testing-library/user-event";

vi.mock("@/context/AuthContext", () => ({
    useAuth: vi.fn(),
}));

vi.mock("@/hooks/useProjects", () => ({
    useProjects: vi.fn(),
}));

vi.mock("@/hooks/utils", () => ({
    handleSubmit: vi.fn(),
}));

const mockUseAuth = vi.mocked(useAuth);
const mockUseProjects = vi.mocked(useProjects);

describe("AddIssueDialogue", () => {
    beforeEach(() => {
        mockUseAuth.mockReturnValue({
            user: null,
            authError: null,
            setAuthError: vi.fn(),
            token: "session-token",
            isLoading: false,
            login: async () => {},
            logout: vi.fn(),
        });
        mockUseProjects.mockReturnValue({
            projects: [{ id: "project-1", name: "Website" }],
            loading: false,
            error: null,
            reload: vi.fn(),
        });
    });

    it("opens the form with available projects and priority choices", async () => {
        render(<AddIssueDialogue setState={vi.fn() as React.Dispatch<React.SetStateAction<Issue[]>>} />);
        const user = userEvent.setup()
        user.click(screen.getByRole("button", { name: "Add Issue" }));

        expect(await screen.findByRole("heading", { name: "Enter Issue details" })).toBeInTheDocument();
        expect(screen.getByLabelText("Title")).toBeInTheDocument();
        expect(screen.getByLabelText("Description")).toBeInTheDocument();
        expect(screen.getByRole("option", { name: "Website" })).toHaveValue("project-1");
        expect(screen.getByRole("option", { name: "Urgent" })).toHaveValue("URGENT");
    });
});