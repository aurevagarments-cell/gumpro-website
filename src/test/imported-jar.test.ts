import { describe, expect, it } from "vitest";
import { jarFrameAt } from "../lib/imported-jar";

describe("Original jar scroll sequence", () => {
  it("starts at the first frame and turns forward with scroll", () => {
    expect(jarFrameAt(0)).toBe(0);
    expect(jarFrameAt(0.41)).toBe(30);
  });
  it("finishes at frame 59 at 82% and never goes out of bounds", () => {
    expect(jarFrameAt(0.82)).toBe(59);
    expect(jarFrameAt(1)).toBe(59);
    expect(jarFrameAt(-1)).toBe(0);
  });
});
