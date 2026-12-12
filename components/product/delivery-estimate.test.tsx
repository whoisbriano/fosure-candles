import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { DeliveryEstimate } from "./delivery-estimate";

describe("DeliveryEstimate", () => {
  it("names DHL as the carrier next to the delivery window", () => {
    const { container } = render(<DeliveryEstimate />);
    expect(container.textContent).toMatch(
      /^Auf Lager\. Mit DHL voraussichtlich bei dir: /
    );
  });

  it("shows the DHL wordmark in text color, the word stays for screen readers", () => {
    const { container } = render(<DeliveryEstimate />);
    const wordmark = container.querySelector("svg");
    expect(wordmark).toHaveAttribute("aria-hidden", "true");
    expect(wordmark?.querySelector("path")).toHaveAttribute(
      "fill",
      "currentColor"
    );
    expect(container.querySelector("img")).toBeNull();
    expect(container.querySelector(".sr-only")).toHaveTextContent(/^DHL$/);
  });
});
