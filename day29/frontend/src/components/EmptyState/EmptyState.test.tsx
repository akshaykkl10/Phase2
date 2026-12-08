import { render, screen } from "@testing-library/react"
import { describe, it, expect } from "vitest"
import EmptyState from "./EmptyState"

describe("EmptyState", () => {
    it("shows the supplied title and description", () => {
        render(
            <EmptyState title="Test Title" description="Test Description"/>
        )
        expect(screen.getByText("Test Title")).toBeInTheDocument()
        expect(screen.getByText("Test Description")).toBeInTheDocument()
    })
})