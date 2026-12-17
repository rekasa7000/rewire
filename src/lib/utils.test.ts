import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("keeps a custom size and a color together", () => {
    expect(cn("text-timer", "text-ink")).toBe("text-timer text-ink");
  });

  it("lets a later size win over an earlier one", () => {
    expect(cn("text-sm", "text-timer")).toBe("text-timer");
  });

  it("lets a later color win over an earlier one", () => {
    expect(cn("text-ink", "text-ink-muted")).toBe("text-ink-muted");
  });
});
