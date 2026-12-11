import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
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

describe("ProductGallery with text on an image", () => {
  const withOverlay = [
    images[0]!,
    {
      ...images[1]!,
      overlay: {
        caption: "Inhalt: 220 g",
        tone: "light" as const,
        measures: [
          { label: "9 cm", axis: "y" as const, at: 25, from: 34, to: 77 },
        ],
      },
    },
  ];

  const hiddenFromScreenReaders = (element: HTMLElement) =>
    element.closest('[aria-hidden="true"]') !== null;

  it("shows the caption only while its image is on screen", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={withOverlay} />);
    expect(hiddenFromScreenReaders(screen.getByText("Inhalt: 220 g"))).toBe(
      true
    );
    await user.click(screen.getByRole("button", { name: "Nächstes Bild" }));
    expect(hiddenFromScreenReaders(screen.getByText("Inhalt: 220 g"))).toBe(
      false
    );
  });

  it("labels the measurement lines", () => {
    render(<ProductGallery images={withOverlay} />);
    expect(screen.getByText("9 cm")).toBeInTheDocument();
  });
});

describe("ProductGallery with a video on the first slide", () => {
  const withVideo = [
    { ...images[0]!, video: { mp4: "/videos/flame.mp4" } },
    images[1]!,
  ];

  const stubReducedMotion = (reduce: boolean) =>
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: reduce && query.includes("reduce"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

  let play: ReturnType<typeof vi.spyOn>;
  let pause: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    play = vi
      .spyOn(HTMLMediaElement.prototype, "play")
      .mockResolvedValue(undefined);
    pause = vi
      .spyOn(HTMLMediaElement.prototype, "pause")
      .mockImplementation(() => {});
    stubReducedMotion(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("plays the video muted and in a loop", () => {
    const { container } = render(<ProductGallery images={withVideo} />);
    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video?.muted).toBe(true);
    expect(video?.loop).toBe(true);
    expect(play).toHaveBeenCalled();
  });

  it("lets the visitor pause and resume the video", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={withVideo} />);
    await user.click(screen.getByRole("button", { name: "Video pausieren" }));
    expect(pause).toHaveBeenCalled();

    play.mockClear();
    await user.click(screen.getByRole("button", { name: "Video abspielen" }));
    expect(play).toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: "Video pausieren" })
    ).toBeInTheDocument();
  });

  it("does not start by itself when the visitor prefers reduced motion", () => {
    stubReducedMotion(true);
    render(<ProductGallery images={withVideo} />);
    expect(play).not.toHaveBeenCalled();
    expect(
      screen.getByRole("button", { name: "Video abspielen" })
    ).toBeInTheDocument();
  });

  it("stops the video when another image is shown", async () => {
    const user = userEvent.setup();
    render(<ProductGallery images={withVideo} />);
    pause.mockClear();
    await user.click(screen.getByRole("button", { name: "Nächstes Bild" }));
    expect(pause).toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: /^Video/ })).toBeNull();
  });
});
