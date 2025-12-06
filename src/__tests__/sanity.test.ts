import { describe, expect, it } from "vitest";
import { promptCategories } from "@/data/prompts";

describe("prompt catalog", () => {
  it("exposes at least one category with prompts", () => {
    expect(promptCategories.length).toBeGreaterThan(0);
    promptCategories.forEach((category) => {
      expect(category.title).toBeTruthy();
      expect(category.prompts.length).toBeGreaterThan(0);
    });
  });
});
