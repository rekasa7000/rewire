import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, expect } from "vitest";
import * as axeMatchers from "vitest-axe/matchers";

expect.extend(axeMatchers);

// jsdom has no canvas. axe's color-contrast check asks for one, then skips; return null so it skips quietly.
// Contrast is checked in the real app (docs/TESTING.md, manual QA).
HTMLCanvasElement.prototype.getContext = () => null;

afterEach(() => {
  cleanup();
});
