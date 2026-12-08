import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProfileAvatar from "./ProfileAvatar";

describe("ProfileAvatar", () => {
    it("renders initials and the full name", () => {
        render(<ProfileAvatar name="Grace Brewster Hopper" />);

        expect(screen.getByText("GBH")).toBeInTheDocument();
        expect(screen.getByText("Grace Brewster Hopper")).toBeInTheDocument();
    });
});