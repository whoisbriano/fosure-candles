import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { LABEL_FRAME, LabelFrame } from "./label-frame";

describe("LabelFrame", () => {
  it("is decorative and draws the frame from the label artwork", () => {
    const { container } = render(<LabelFrame />);
    const svg = container.querySelector("svg");
    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveAttribute(
      "viewBox",
      `0 0 ${LABEL_FRAME.width} ${LABEL_FRAME.height}`
    );
    expect(container.querySelector("use")).toHaveAttribute(
      "href",
      `${LABEL_FRAME.src}#${LABEL_FRAME.symbolId}`
    );
  });

  it("points at artwork that exists and uses the same drawing area", () => {
    const artwork = readFileSync(
      join(process.cwd(), "public", LABEL_FRAME.src),
      "utf8"
    );
    expect(artwork).toContain(
      `viewBox="0 0 ${LABEL_FRAME.width} ${LABEL_FRAME.height}"`
    );
    expect(artwork).toContain(`id="${LABEL_FRAME.symbolId}"`);
  });
});
