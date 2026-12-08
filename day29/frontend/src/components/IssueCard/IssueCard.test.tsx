import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import IssueCard from "./IssueCard";
import type { Issue } from "@/types";

const issue: Issue = {
    id: "issue-1",
    title: "Fix checkout",
    description: "Checkout fails on submit",
    priority: "HIGH",
    status: "IN_PROGRESS",
    project: { name: "Storefront" },
    created_by_id: "user-1",
    assigned_to_id: "user-2",
    createdat: "2026-12-01T10:00:00.000Z",
    updatedat: "2026-12-02T10:00:00.000Z",
    created_by: { name: "Ada Lovelace", email: "ada@example.com", role: "USER" },
    assigned_to: { name: "Grace Hopper", email: "grace@example.com", role: "AGENT" },
};

describe("IssueCard", () => {
    it("shows issue details, project, assignee, priority, and status", () => {
        render(<IssueCard issue={issue} />);

        expect(screen.getByText("Fix checkout")).toBeInTheDocument();
        expect(screen.getByText("Checkout fails on submit")).toBeInTheDocument();
        expect(screen.getByText("Project: Storefront")).toBeInTheDocument();
        expect(screen.getByText("Grace Hopper")).toBeInTheDocument();
        expect(screen.getByText("High")).toBeInTheDocument();
        expect(screen.getByText("In progress")).toBeInTheDocument();
        expect(screen.getByText("GH")).toBeInTheDocument();
    });

    it("uses an unassigned fallback when no assignee is set", () => {
        render(<IssueCard issue={{ ...issue, assigned_to: null, assigned_to_id: null }} />);

        expect(screen.getByText("Unassigned")).toBeInTheDocument();
        expect(screen.getByText("?")).toBeInTheDocument();
    });
});