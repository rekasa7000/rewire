import { $, expect } from "@wdio/globals";

describe("smoke", () => {
  it("opens on Home with the main navigation", async () => {
    await expect($("h1")).toHaveText("Home");
    await expect($("nav[aria-label='Main']")).toBeDisplayed();
  });

  it("moves to another section from the navigation", async () => {
    await $("nav[aria-label='Main']").$("a=Bank").click();

    await expect($("h1")).toHaveText("Phrase bank");
  });
});
