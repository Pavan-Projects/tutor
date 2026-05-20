import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("renders the heading and a primary button", () => {
    render(<Home />);
    expect(screen.getByRole("heading", { name: "Tutor" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Primary" })).toBeInTheDocument();
  });
});
