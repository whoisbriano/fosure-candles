import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { SiteFooter } from "./site-footer";

const footerLink = (name: string) =>
  within(screen.getByRole("contentinfo")).getByRole("link", {
    name: new RegExp(`^${name}`),
  });

describe("SiteFooter", () => {
  it("links to the legal texts in the shop", () => {
    render(<SiteFooter />);
    expect(footerLink("Impressum")).toHaveAttribute(
      "href",
      "https://fosurecandles.com/pages/impressum"
    );
    expect(footerLink("Datenschutz")).toHaveAttribute(
      "href",
      "https://fosurecandles.com/policies/privacy-policy"
    );
    expect(footerLink("AGB")).toHaveAttribute(
      "href",
      "https://fosurecandles.com/pages/agb"
    );
    expect(footerLink("Widerrufsbelehrung")).toHaveAttribute(
      "href",
      "https://fosurecandles.com/pages/wiederrufsbelehrung"
    );
  });

  it("opens every link in a new tab and says so to screen readers", () => {
    render(<SiteFooter />);
    const links = within(screen.getByRole("contentinfo")).getAllByRole("link");
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link.getAttribute("rel")).toContain("noopener");
      expect(link).toHaveTextContent("(öffnet in neuem Tab)");
    }
  });

  it("does not lead away to other products", () => {
    render(<SiteFooter />);
    const hrefs = within(screen.getByRole("contentinfo"))
      .getAllByRole("link")
      .map((link) => link.getAttribute("href") ?? "");
    expect(
      hrefs.filter((href) => /\/(products|collections)\//.test(href))
    ).toEqual([]);
  });

  it("states the year, that prices include VAT and when shipping is free", () => {
    render(<SiteFooter />);
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent(
      `© ${new Date().getFullYear()} Fosure Candles`
    );
    expect(footer).toHaveTextContent(
      "Alle Preise inkl. MwSt., zzgl. Versandkosten. Ab 50 € versandkostenfrei innerhalb Deutschlands."
    );
  });
});
