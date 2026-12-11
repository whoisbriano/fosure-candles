import { describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductGallery } from "./product-gallery";

vi.mock("next/image", () => ({
  default: ({
    src,
    alt,
    priority: _priority,
    fill: _fill,
    ...rest
  }: Record<string, unknown>) => createElement("img", { src, alt, ...rest }),
}));

const images = [
  {
    src: "https://cdn.shopify.com/s/files/a.jpg",
    alt: "Freisteller",
    width: 100,
    height: 100,
  },
  {
    src: "https://cdn.shopify.com/s/files/b.jpg",
    alt: "Mood",
    width: 100,
    height: 100,
  },
];

describe("ProductGallery", () => {
  it("steps through images and wraps around", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} />);
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Nächstes Bild" }));
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Nächstes Bild" }));
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
  });

  it("jumps to an image via its thumbnail", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={images} />);
    const thumb = screen.getByRole("button", { name: "Bild 2 anzeigen" });
    await user.click(thumb);
    expect(thumb).toHaveAttribute("aria-current", "true");
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
  });

  it("hides navigation for a single image", () => {
    render(<ProductGallery images={[images[0]!]} />);
    expect(screen.queryByRole("button", { name: "Nächstes Bild" })).toBeNull();
  });
});
