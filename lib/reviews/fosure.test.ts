import { describe, expect, it } from "vitest";
import { fosureReviewSource, fosureReviews } from "./fosure";

describe("fosure reviews", () => {
  it("names reviewers only by first name and initial", () => {
    for (const review of fosureReviews) {
      expect(review.author).toMatch(/^\p{L}+(?:-\p{L}+)*(?: \p{L}\.)?$/u);
    }
  });

  it("quotes every review with a text and the day it was published", () => {
    for (const review of fosureReviews) {
      expect(review.text.trim(), review.author).not.toBe("");
      expect(review.date, review.author).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(review.date <= fosureReviewSource.asOf, review.author).toBe(true);
    }
  });

  it("never shows more reviews than the source counts", () => {
    expect(fosureReviews.length).toBeGreaterThan(0);
    expect(fosureReviews.length).toBeLessThanOrEqual(fosureReviewSource.count);
  });
});
