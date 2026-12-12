import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import type { ScentTrait } from "@/lib/products/types";
import { ScentProfile } from "./scent-profile";

const traits: ScentTrait[] = [
  { label: "Holzig", level: 5 },
  { label: "Süß", level: 3 },
  { label: "Frisch", level: 2 },
];

describe("ScentProfile", () => {
  it("names each level in words next to its line", () => {
    render(<ScentProfile intensity="Kräftig" traits={traits} />);
    const row = (label: string) =>
      screen.getByText(label, { selector: "dt" }).parentElement!;
    expect(within(row("Holzig")).getByText("prägend")).toBeInTheDocument();
    expect(within(row("Süß")).getByText("spürbar")).toBeInTheDocument();
    expect(within(row("Frisch")).getByText("dezent")).toBeInTheDocument();
  });

  it("gives screen readers the level on the five-step scale", () => {
    render(<ScentProfile intensity="Kräftig" traits={traits} />);
    expect(screen.getByText("Holzig").nextElementSibling).toHaveTextContent(
      "prägend, 5 von 5"
    );
    expect(screen.getByText("Intensität:", { exact: false })).toHaveTextContent(
      "Intensität: Kräftig"
    );
  });
});
