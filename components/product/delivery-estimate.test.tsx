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

  it("shows the DHL logo in place of the word, which stays for screen readers", () => {
    const { container } = render(<DeliveryEstimate />);
    const logo = container.querySelector("img");
    expect(logo?.getAttribute("src")).toContain("dhl.svg");
    expect(logo).toHaveAttribute("alt", "");
    expect(container.querySelector(".sr-only")).toHaveTextContent(/^DHL$/);
  });
});
