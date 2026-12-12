import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { render, screen, within } from "@testing-library/react";
import type { ProductContent } from "@/lib/products/types";
import { ScentProfile } from "./scent-profile";

vi.mock("next/image", () => ({
  default: ({ src, alt, fill: _fill, ...rest }: Record<string, unknown>) =>
    createElement("img", { src, alt, ...rest }),
}));

const scent: ProductContent["scent"] = {
  headline: "So riecht Woodan",
  intro: "Ein Duft in drei Akten.",
  tiers: [],
  intensity: "Kräftig",
  traits: [
    { label: "Holzig", level: 5, notes: ["Eiche", "Irisholz"] },
    { label: "Rauchig", level: 4, notes: ["Weihrauch", "Tabak"] },
    { label: "Würzig", level: 4, notes: ["Nelke", "Vetiver"] },
    { label: "Süß", level: 3, notes: ["Tabak", "Moschus"] },
    { label: "Frisch", level: 2, notes: ["Zitrone", "Limette", "Minze"] },
  ],
  plate: {
    image: {
      src: "/images/zutaten.jpg",
      alt: "Kerze von oben, im Kreis um sie ihre Zutaten",
      width: 2000,
      height: 2000,
    },
    ingredients: [
      [406, 41, 595, 200],
      [775, 311, 939, 457],
      [639, 738, 822, 917],
      [195, 712, 359, 896],
      [51, 303, 222, 469],
    ],
  },
};

const facet = (name: string) =>
  screen.getByRole("heading", { level: 3, name }).closest("li")!;

describe("ScentProfile", () => {
  it("lists every facet with its level in words and its step on the scale", () => {
    render(<ScentProfile scent={scent} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(5);
    expect(facet("Holzig")).toHaveTextContent("prägend · 5 von 5");
    expect(facet("Rauchig")).toHaveTextContent("deutlich · 4 von 5");
    expect(facet("Süß")).toHaveTextContent("spürbar · 3 von 5");
    expect(facet("Frisch")).toHaveTextContent("dezent · 2 von 5");
  });

  it("names the notes behind each facet as separate tags", () => {
    render(<ScentProfile scent={scent} />);
    const notes = (name: string) =>
      within(facet(name))
        .getAllByRole("listitem")
        .map((item) => item.textContent);
    expect(notes("Holzig")).toEqual(["Eiche", "Irisholz"]);
    expect(notes("Frisch")).toEqual(["Zitrone", "Limette", "Minze"]);
  });

  it("announces each facet once, although its name also labels the photo", () => {
    render(<ScentProfile scent={scent} />);
    const announced = screen
      .getAllByText("Holzig")
      .filter((element) => !element.closest("[aria-hidden]"));
    expect(announced).toHaveLength(1);
  });

  it("draws the outline further out the stronger a facet is, in equal steps", () => {
    const { container } = render(<ScentProfile scent={scent} />);
    const outline = container.querySelector("polygon")!;
    const [, , width = 0, height = 0] = outline
      .closest("svg")!
      .getAttribute("viewBox")!
      .split(" ")
      .map(Number);
    const reach = outline
      .getAttribute("points")!
      .split(" ")
      .map((pair) => {
        const [x = 0, y = 0] = pair.split(",").map(Number);
        return Math.hypot(x - width / 2, y - height / 2);
      });
    const [holzig = 0, rauchig = 0, wuerzig = 0, suess = 0, frisch = 0] = reach;

    expect(reach).toHaveLength(5);
    expect(rauchig).toBeCloseTo(wuerzig, 0);
    expect(holzig).toBeGreaterThan(rauchig);
    expect(wuerzig).toBeGreaterThan(suess);
    expect(suess).toBeGreaterThan(frisch);
    expect(holzig - rauchig).toBeCloseTo(suess - frisch, 0);
  });

  it("describes the photo for people who cannot see it", () => {
    render(<ScentProfile scent={scent} />);
    expect(
      screen.getByRole("img", {
        name: "Kerze von oben, im Kreis um sie ihre Zutaten",
      })
    ).toBeInTheDocument();
  });

  it("names the overall intensity", () => {
    render(<ScentProfile scent={scent} />);
    expect(screen.getByText("Intensität").nextElementSibling).toHaveTextContent(
      "Kräftig"
    );
  });
});
