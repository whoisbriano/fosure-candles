import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { woodan } from "@/lib/products/woodan";
import { ScentNotes } from "./scent-notes";

describe("ScentNotes", () => {
  it("names top, heart and base note and jumps to the scent section", () => {
    render(<ScentNotes tiers={woodan.scent.tiers} />);
    const link = screen.getByRole("link", {
      name: /kopfnote zitrus & cognac.*herznote blüten & gewürz.*basisnote rauch & holz/i,
    });
    expect(link).toHaveAttribute("href", "#duft");
  });
});
