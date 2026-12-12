import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("shows only the logo, without links or promises", () => {
    render(<SiteHeader />);
    const header = screen.getByRole("banner");
    expect(screen.getByAltText("Fosure Candles")).toBeInTheDocument();
    expect(header.textContent?.trim()).toBe("");
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
});
