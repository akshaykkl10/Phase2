import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectCard from "./ProjectCard";

describe("ProjectCard", () => {
    it("renders the project title", () => {
        render(<ProjectCard title="Website refresh" />);

        expect(screen.getByText("Website refresh")).toBeInTheDocument();
    });
});