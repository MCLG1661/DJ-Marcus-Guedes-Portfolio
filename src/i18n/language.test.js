import { describe, expect, test } from "bun:test";
import { resolveLanguage } from "./language";

describe("visitor language preference", () => {
  test("defaults to Portuguese when no preference is saved", () => {
    expect(resolveLanguage(null)).toBe("pt");
  });
  test("restores the English selection", () => {
    expect(resolveLanguage("en")).toBe("en");
  });
  test("falls back to Portuguese for unsupported preferences", () => {
    expect(resolveLanguage("es")).toBe("pt");
  });
});
