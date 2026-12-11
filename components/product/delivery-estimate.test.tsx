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
});
