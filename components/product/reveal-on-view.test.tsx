import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { RevealOnView } from "./reveal-on-view";

type Entry = { isIntersecting: boolean };

// Stellt den Browser nach: wo der Inhalt beim Laden liegt, ob wenig Bewegung
// gewünscht ist und ob der Browser das Hineinscrollen beobachten kann. Den
// Beobachter löst der Test von Hand aus.
function mount({
  top,
  reducedMotion = false,
  canObserve = true,
}: {
  top: number;
  reducedMotion?: boolean;
  canObserve?: boolean;
}) {
  let notify: (entries: Entry[]) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    canObserve
      ? class {
          observe = vi.fn();
          disconnect = vi.fn();
          constructor(callback: (entries: Entry[]) => void) {
            notify = callback;
          }
        }
      : undefined
  );
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: reducedMotion && query.includes("prefers-reduced-motion"),
  }));
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
    top,
  } as DOMRect);

  render(
    <RevealOnView>
      <p>Inhalt</p>
    </RevealOnView>
  );
  return {
    wrapper: screen.getByText("Inhalt").parentElement!,
    scroll: (isIntersecting: boolean) => notify([{ isIntersecting }]),
  };
}

const BELOW_THE_FOLD = window.innerHeight + 500;

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("RevealOnView", () => {
  it("holds content below the fold back until it scrolls into view", () => {
    const { wrapper, scroll } = mount({ top: BELOW_THE_FOLD });
    expect(wrapper).toHaveAttribute("data-reveal", "armed");

    scroll(false);
    expect(wrapper).toHaveAttribute("data-reveal", "armed");

    scroll(true);
    expect(wrapper).toHaveAttribute("data-reveal", "shown");
  });

  it("leaves content alone that is already in view on load", () => {
    const { wrapper } = mount({ top: 100 });
    expect(wrapper).not.toHaveAttribute("data-reveal");
  });

  it("never hides content from people who prefer reduced motion", () => {
    const { wrapper } = mount({ top: BELOW_THE_FOLD, reducedMotion: true });
    expect(wrapper).not.toHaveAttribute("data-reveal");
  });

  it("never hides content when the browser cannot watch it scroll in", () => {
    const { wrapper } = mount({ top: BELOW_THE_FOLD, canObserve: false });
    expect(wrapper).not.toHaveAttribute("data-reveal");
  });
});
