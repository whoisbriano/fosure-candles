import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import type { Review, ReviewSource } from "@/lib/reviews/types";
import { ReviewsSection } from "./reviews-section";

const source: ReviewSource = {
  name: "Trustpilot",
  url: "https://de.trustpilot.com/review/example.com",
  score: 4.8,
  count: 60,
  asOf: "2026-12-12",
  verification: "„Verifiziert“ heißt: Der Kauf wurde bestätigt.",
};

const reviews: Review[] = [
  {
    stars: 5,
    text: "Riecht traumhaft!",
    author: "Jakob",
    date: "2022-11-15",
    verified: true,
    about: "Woodan",
  },
  {
    stars: 4,
    text: "Gute Kerze.\nKommt wieder.",
    author: "Lara E.",
    date: "2026-12-03",
    verified: false,
  },
];

const card = (author: string) => screen.getByText(author).closest("figure")!;

describe("ReviewsSection", () => {
  it("shows the overall score with its source and the number of reviews", () => {
    render(<ReviewsSection source={source} reviews={reviews} />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Das sagen andere" })
    ).toBeInTheDocument();
    expect(screen.getByText("4,8 von 5").parentElement).toHaveTextContent(
      "4,8 von 5 · 60 Bewertungen bei Trustpilot"
    );
  });

  it("quotes each review with its stars, author, date and the product it names", () => {
    render(<ReviewsSection source={source} reviews={reviews} />);
    expect(screen.getAllByRole("listitem")).toHaveLength(2);

    const jakob = within(card("Jakob"));
    expect(jakob.getByText("„Riecht traumhaft!“")).toBeInTheDocument();
    expect(jakob.getByText("5 von 5 Sternen")).toBeInTheDocument();
    expect(jakob.getByText("15. Nov. 2022")).toHaveAttribute(
      "datetime",
      "2022-11-15"
    );
    expect(jakob.getByText("über Woodan")).toBeInTheDocument();

    const lara = within(card("Lara E."));
    expect(lara.getByText("4 von 5 Sternen")).toBeInTheDocument();
    expect(lara.getByText("3. Dez. 2026")).toBeInTheDocument();
  });

  it("marks only the reviews the source has verified", () => {
    render(<ReviewsSection source={source} reviews={reviews} />);
    expect(within(card("Jakob")).getByText("Verifiziert")).toBeInTheDocument();
    expect(within(card("Lara E.")).queryByText("Verifiziert")).toBeNull();
  });

  it("says where the reviews come from, how they are checked, and links to all of them", () => {
    render(<ReviewsSection source={source} reviews={reviews} />);
    expect(
      screen.getByText(/Alle Bewertungen stammen von Trustpilot\./)
    ).toHaveTextContent(
      "Eine Auswahl. Alle Bewertungen stammen von Trustpilot. „Verifiziert“ heißt: Der Kauf wurde bestätigt."
    );
    const link = screen.getByRole("link", {
      name: /^Alle 60 Bewertungen bei Trustpilot lesen/,
    });
    expect(link).toHaveAttribute(
      "href",
      "https://de.trustpilot.com/review/example.com"
    );
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });

  it("shows nothing when there are no reviews", () => {
    const { container } = render(
      <ReviewsSection source={source} reviews={[]} />
    );
    expect(container).toBeEmptyDOMElement();
  });
});
