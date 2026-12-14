import { $, expect } from "@wdio/globals";

describe("smoke", () => {
  it("opens the main window with the app name", async () => {
    await expect($("h1")).toHaveText("rewire");
  });
});
