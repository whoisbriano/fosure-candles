import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { ScentNotes } from "./scent-notes";

describe("ScentNotes", () => {
  it("names the key notes and jumps to the scent section", () => {
    render(<ScentNotes notes={["Tabak", "Cognac", "Eichenholz"]} />);
    const link = screen.getByRole("link", {
      name: /duftnoten.*tabak.*cognac.*eichenholz/i,
    });
    expect(link).toHaveAttribute("href", "#duft");
  });
});
