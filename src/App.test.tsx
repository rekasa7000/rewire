import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import App from "./App";

describe("App", () => {
  it("shows the app name and tagline", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "rewire" })).toBeInTheDocument();
    expect(screen.getByText("Stop translating. Start answering.")).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<App />);

    expect(await axe(container)).toHaveNoViolations();
  });
});
