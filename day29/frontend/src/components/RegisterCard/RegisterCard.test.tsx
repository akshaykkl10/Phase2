import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import RegisterCard from "./RegisterCard";

describe("RegisterCard", () => {
    it("renders the registration heading", () => {
        render(<RegisterCard />);

        expect(screen.getByText("Register")).toBeInTheDocument();
    });
});