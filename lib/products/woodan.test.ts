import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { woodan } from "./woodan";

// Alle Pfade auf Bilder und Videos, egal wo sie in den Produktdaten stehen.
const mediaPaths = (value: unknown): string[] =>
  [...JSON.stringify(value).matchAll(/"(\/(?:images|videos)\/[^"]+)"/g)].map(
    (match) => match[1] ?? ""
  );

describe("woodan", () => {
  it("only points to image and video files that exist in public/", () => {
    const paths = mediaPaths(woodan);
    expect(paths.length).toBeGreaterThan(10);
    for (const path of paths) {
      expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
    }
  });

  it("shows one group of ingredients in the plate photo for every scent facet", () => {
    expect(woodan.scent.plate.ingredients).toHaveLength(
      woodan.scent.traits.length
    );
  });

  it("only credits scent facets with notes from the scent pyramid", () => {
    const pyramid = woodan.scent.tiers.flatMap((tier) => tier.notes);
    for (const trait of woodan.scent.traits) {
      expect(trait.notes.length, trait.label).toBeGreaterThan(0);
      for (const note of trait.notes) {
        expect(pyramid, `${trait.label}: ${note}`).toContain(note);
      }
    }
  });
});
