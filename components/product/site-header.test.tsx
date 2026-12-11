import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("shows the logo with the shipping and origin promises in one row", () => {
    render(<SiteHeader />);
    const header = screen.getByRole("banner");
    expect(screen.getByAltText("Fosure Candles")).toBeInTheDocument();
    expect(header).toHaveTextContent("Kostenloser Versand ab 50 € (DE)");
    expect(header).toHaveTextContent("Handgegossen in Deutschland");
  });
});
