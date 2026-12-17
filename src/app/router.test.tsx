import { RouterProvider } from "@tanstack/react-router";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import { createAppRouter } from "./router";

function renderApp(initialPath = "/") {
  return render(<RouterProvider router={createAppRouter(initialPath)} />);
}

describe("app shell", () => {
  it("shows the five main sections with visible labels", async () => {
    renderApp();
    const nav = await screen.findByRole("navigation", { name: "Main" });

    const labels = within(nav)
      .getAllByRole("link")
      .map((link) => link.textContent);
    expect(labels).toEqual(["Home", "Practice", "Bank", "Progress", "Settings"]);
  });

  it("starts on Home and marks it as the current page", async () => {
    renderApp();

    expect(await screen.findByRole("heading", { level: 1, name: "Home" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Bank" })).not.toHaveAttribute("aria-current");
  });

  it("moves to a section when its link is clicked", async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(await screen.findByRole("link", { name: "Bank" }));

    expect(await screen.findByRole("heading", { level: 1, name: "Phrase bank" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Bank" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });

  it.each(["/", "/practice", "/bank", "/progress", "/settings"])(
    "has no accessibility violations on %s",
    async (path) => {
      const { container } = renderApp(path);
      await screen.findByRole("heading", { level: 1 });

      expect(await axe(container)).toHaveNoViolations();
    },
  );
});
