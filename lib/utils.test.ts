import { describe, it, expect } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("kombiniert Klassen", () => {
    expect(cn("foo", "bar")).toBe("foo bar");
  });

  it("filtert falsy Werte", () => {
    expect(cn("foo", false, null, undefined, "bar")).toBe("foo bar");
  });

  it("dedupliziert Tailwind-Konflikte über twMerge", () => {
    expect(cn("px-2", "px-4")).toBe("px-4");
    expect(cn("text-sm", "text-lg")).toBe("text-lg");
  });

  it("kombiniert mit conditional objects", () => {
    expect(cn("base", { active: true, disabled: false })).toBe("base active");
  });
});
